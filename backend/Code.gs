/**
 * Sunstone AI Bootcamp — Backend (Google Apps Script)
 * =====================================================
 * ONE file does everything:
 *   • setup()      → builds all tabs, headers, and formulas in the sheet (run once).
 *   • doPost(e)    → receives registrations + task/LIP submissions from the website.
 *   • doGet(e)     → health check + live counts.
 *
 * HOW TO USE (≈4 clicks — see backend/SETUP.md for the walkthrough with pictures):
 *   1. Create a blank Google Sheet (sheets.new).
 *   2. Extensions → Apps Script. Delete the boilerplate. Paste THIS whole file. Save.
 *   3. Run ▶ and choose `setup` once. Authorize when asked (click through the
 *      "unverified app" warning — normal for personal scripts). Your 7 tabs appear.
 *   4. Deploy → New deployment → Web app → Execute as: Me → Who has access: Anyone.
 *      Copy the /exec URL and send it to Claude.
 *
 * The website only WRITES to Registrations_Raw + Tasks_LIPs (+ forum later).
 * All dedupe / test / enrolled / attendance logic is FORMULAS in this sheet — see setup().
 */

/* ----------------------------- config ----------------------------- */
var TABS = {
  raw: "Registrations_Raw",
  deduped: "Registrations_Deduped",
  gate: "Gate_Test",
  enrolled: "Enrolled",
  attendance: "Attendance",
  tasks: "Tasks_LIPs",
  forumThreads: "ForumThreads",
  forumReplies: "ForumReplies",
  forumVotes: "ForumVotes",
  templatized: "Templatized_Emails",
  personalized: "Personalized_Emails",
  marketing: "Marketing_Emails",
};
// Any valid email is accepted — students don't have @sunstone.in addresses.
// Email remains the identity / dedup key, just with no domain restriction.
var VALID_EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
// Shared secret that gates the analysis endpoints (read user data + write drafts).
// CHANGE THIS to a random string, and put the SAME value in analysis/config.json.
var API_TOKEN = "REPLACE_WITH_YOUR_SECRET"; // set to a random secret; must match web/.env.local API_TOKEN (real value kept out of git)
// The only tabs the analysis/AI layer is allowed to WRITE to (the sandbox).
var DRAFT_TABS = { "Personalized_Emails": true, "Templatized_Emails": true };
// Templatized emails (registration / enrollment / receipt) SEND automatically when queued if true.
// Set false to require a human to tick the HITL box first. (Personalized always needs HITL.)
var AUTO_SEND_TEMPLATIZED = true;
var FROM_NAME = "Sunstone AI Bootcamp";
// Cohort community invite (WhatsApp/Discord) — sent in the enrollment email. Paste the link here.
// Leave "" and the line is simply omitted from the email.
var COMMUNITY_INVITE_URL = "";
// Public site URL once deployed (e.g. "https://ai-bootcamp.vercel.app"). Used to link the bootcamp hub
// in emails. Leave "" to omit. No trailing slash.
var SITE_URL = "";

/* ----------------------------- setup ------------------------------ */
// Builds the whole spreadsheet. Safe to re-run: existing tabs are left untouched.
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1 — Registrations_Raw (website appends; no formulas)
  ensureTab(ss, TABS.raw, [
    "Timestamp", "UserID", "Name", "Email", "Phone", "Program", "CGPA", "Build Idea", "Artefact", "Why",
  ]);

  // 2 — Registrations_Deduped (one row per email; canonical record via XLOOKUP first-match)
  var dd = ensureTab(ss, TABS.deduped, [
    "UserID", "Name", "Email", "Phone", "Program", "CGPA", "Build Idea", "Artefact", "Why", "First Registered",
  ]);
  if (dd.created) {
    var R = TABS.raw;
    // C = the unique emails (the dedupe); every other column = XLOOKUP first match by email.
    dd.sheet.getRange("C2").setFormula(
      '=UNIQUE(FILTER(' + R + '!D2:D, ' + R + '!D2:D<>""))');
    dd.sheet.getRange("A2").setFormula(xl(R, "B2:B")); // UserID
    dd.sheet.getRange("B2").setFormula(xl(R, "C2:C")); // Name
    dd.sheet.getRange("D2").setFormula(xl(R, "E2:E")); // Phone
    dd.sheet.getRange("E2").setFormula(xl(R, "F2:F")); // Program
    dd.sheet.getRange("F2").setFormula(xl(R, "G2:G")); // CGPA
    dd.sheet.getRange("G2").setFormula(xl(R, "H2:H")); // Build Idea
    dd.sheet.getRange("H2").setFormula(xl(R, "I2:I")); // Artefact
    dd.sheet.getRange("I2").setFormula(xl(R, "J2:J")); // Why
    dd.sheet.getRange("J2").setFormula(xl(R, "A2:A")); // First Registered (timestamp)
    dd.sheet.getRange("J2:J").setNumberFormat("yyyy-mm-dd hh:mm");
  }

  // 3 — Gate_Test (identity auto-mirrored; Test picked from a Pass/Fail dropdown)
  var gt = ensureTab(ss, TABS.gate, ["UserID", "Name", "Email", "Test (Pass/Fail)", "Notes"]);
  if (gt.created) {
    gt.sheet.getRange("A2").setFormula(
      '=FILTER(' + TABS.deduped + '!A2:C, ' + TABS.deduped + '!C2:C<>"")');
  }
  // Pass/Fail dropdown on the Test column — applied every run so it lands on the existing tab too.
  gt.sheet.getRange("D2:D1000").setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(["Pass", "Fail"], true).setAllowInvalid(false).build()
  );

  // 4 — Enrolled (yes/no from the Test result; robust XLOOKUP by UserID)
  var en = ensureTab(ss, TABS.enrolled, ["UserID", "Name", "Email", "Enrolled"]);
  if (en.created) {
    en.sheet.getRange("A2").setFormula(
      '=FILTER(' + TABS.gate + '!A2:C, ' + TABS.gate + '!C2:C<>"")');
    en.sheet.getRange("D2").setFormula(
      '=ARRAYFORMULA(IF(A2:A="","",IF(XLOOKUP(A2:A,' + TABS.gate + '!A2:A,' + TABS.gate + '!D2:D)="Pass","yes","no")))');
  }

  // 5 — Attendance (enrolled roster auto-mirrored; days are manual checkboxes)
  var at = ensureTab(ss, TABS.attendance,
    ["UserID", "Name", "Day 0", "Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Still Active?"]);
  if (at.created) {
    at.sheet.getRange("A2").setFormula(
      '=FILTER(' + TABS.enrolled + '!A2:B, ' + TABS.enrolled + '!D2:D="yes")');
    at.sheet.getRange("C2:H400").insertCheckboxes();
  }

  // 6 — Tasks_LIPs (website appends; UserID + Enrolled? resolved in code, no formula)
  ensureTab(ss, TABS.tasks, [
    "Timestamp", "Email", "UserID", "Day", "Type", "URL 1 (Tech/Repo)", "URL 2 (LinkedIn/Video)", "Enrolled?",
  ]);

  // 7 — Forum (structure ready; website wiring is a later phase)
  ensureTab(ss, TABS.forumThreads,
    ["ThreadID", "CreatedAt", "Handle", "Category", "Title", "Body", "Tags", "Pinned"]);
  ensureTab(ss, TABS.forumReplies, ["ReplyID", "ThreadID", "CreatedAt", "Handle", "Body"]);
  ensureTab(ss, TABS.forumVotes, ["TargetType", "TargetID", "Handle", "Direction", "CreatedAt"]);

  // 8 — Email tabs (engagement layer). Claude writes drafts here (sandboxed); a human ticks HITL;
  //     Apps Script sends via MailApp on approval. HITL = a checkbox in column H.
  // Email tabs. We do NOT pre-insert checkboxes here — pre-filling cells with checkboxes makes them
  // "non-empty", which inflates getLastRow() and pushed appended rows far down the sheet. The HITL
  // checkbox is now applied per-row when a row is written (queueTemplatized / the draft handler).
  var emailCols = ["Date", "Type", "UserID", "Email", "Subject", "Body", "Why", "HITL", "Sent?", "Sent At"];
  ensureTab(ss, TABS.templatized, emailCols);
  ensureTab(ss, TABS.personalized, emailCols);
  ensureTab(ss, TABS.marketing, ["Date", "Subject", "Body", "Audience", "HITL", "Sent?", "Sent At"]);

  // tidy: drop the default empty "Sheet1" if it's still there and unused
  var def = ss.getSheetByName("Sheet1");
  if (def && ss.getSheets().length > 1 && def.getLastRow() === 0) ss.deleteSheet(def);

  installTriggers();
  SpreadsheetApp.getActiveSpreadsheet().toast("Setup complete — tabs + email triggers ready.", "Sunstone", 5);
}

// helper: XLOOKUP first-match by email (spilled), blank-safe. Used by Registrations_Deduped.
function xl(rawTab, returnRange) {
  return '=ARRAYFORMULA(IF(C2:C="","",XLOOKUP(C2:C,' + rawTab + '!D2:D,' + rawTab + '!' + returnRange + ')))';
}

// helper: create a tab with a bold, frozen header row if it doesn't already exist.
function ensureTab(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (sheet) return { sheet: sheet, created: false };
  sheet = ss.insertSheet(name);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, headers.length).setBackground("#eceef0");
  return { sheet: sheet, created: true };
}

/* --------------------------- write API ---------------------------- */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var type = data.type || "registration";
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (type === "registration") {
      var email = String(data.email || "").trim();
      if (!VALID_EMAIL.test(email)) {
        return json({ ok: false, error: "Please enter a valid email." });
      }
      ss.getSheetByName(TABS.raw).appendRow([
        new Date(), data.userId || "", data.name || "", email, data.phone || "",
        data.program || "", data.cgpa || "", data.build_idea || "", data.artefact || "", data.why || "",
      ]);
      queueTemplatized("Registration confirmation", email, data.name || "", data.userId || "", {});
      return json({ ok: true });
    }

    if (type === "submission") {
      var semail = String(data.email || "").trim();
      if (!VALID_EMAIL.test(semail)) {
        return json({ ok: false, error: "Please enter a valid email." });
      }
      var uid2 = lookupUserId(semail);
      var enrolled = isEnrolled(semail);
      ss.getSheetByName(TABS.tasks).appendRow([
        new Date(), semail, uid2, data.day || "", data.subtype || "daily",
        data.url1 || "", data.url2 || "", enrolled ? "yes" : "no",
      ]);
      queueTemplatized("Task receipt", semail, lookupName(semail), uid2, { day: data.day || "" });
      return json({ ok: true, enrolled: enrolled, userId: uid2 });
    }

    if (type === "draft") {
      // Sandboxed write: token-gated, and ONLY into the allowed email tabs.
      if (data.token !== API_TOKEN) return json({ ok: false, error: "unauthorized" });
      var tab = data.tab;
      if (!DRAFT_TABS[tab]) return json({ ok: false, error: "tab not allowed: " + tab });
      var dsh = ss.getSheetByName(tab);
      var drow = emailNextRow(dsh);
      dsh.getRange(drow, 1, 1, 10).setValues([[
        new Date(), data.emailType || "", data.userId || "", data.email || "",
        data.subject || "", data.body || "", data.why || "", false, "", "",
      ]]);
      dsh.getRange(drow, 8).setDataValidation(checkboxRule());
      return json({ ok: true });
    }

    return json({ ok: false, error: "Unknown type: " + type });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// Is this email on the Enrolled sheet with Enrolled = "yes"?
function isEnrolled(email) {
  if (!email) return false;
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.enrolled);
  if (!sh) return false;
  var last = sh.getLastRow();
  if (last < 2) return false;
  var emails = sh.getRange(2, 3, last - 1, 1).getValues(); // col C = Email
  var status = sh.getRange(2, 4, last - 1, 1).getValues(); // col D = Enrolled
  var target = String(email).trim().toLowerCase();
  for (var i = 0; i < emails.length; i++) {
    if (String(emails[i][0]).trim().toLowerCase() === target) {
      return String(status[i][0]).trim().toLowerCase() === "yes";
    }
  }
  return false;
}

// All enrolled students: [{ userId, name, email }] where Enrolled = "yes".
function getEnrolledList() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.enrolled);
  if (!sh) return [];
  var last = sh.getLastRow();
  if (last < 2) return [];
  var rows = sh.getRange(2, 1, last - 1, 4).getValues(); // UserID, Name, Email, Enrolled
  var out = [];
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][2] && String(rows[i][3]).trim().toLowerCase() === "yes") {
      out.push({ userId: rows[i][0], name: rows[i][1], email: rows[i][2] });
    }
  }
  return out;
}

// Everything about ONE user, for per-user analysis: profile + their submissions + streak + enrolled.
function getUserData(email) {
  if (!email) return null;
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var target = String(email).trim().toLowerCase();

  // profile (the deduped registration record)
  var profile = null;
  var dd = ss.getSheetByName(TABS.deduped);
  if (dd && dd.getLastRow() >= 2) {
    var hP = dd.getRange(1, 1, 1, dd.getLastColumn()).getValues()[0];
    var vP = dd.getRange(2, 1, dd.getLastRow() - 1, dd.getLastColumn()).getValues();
    for (var i = 0; i < vP.length; i++) {
      if (String(vP[i][2]).trim().toLowerCase() === target) { // col C = Email
        profile = {};
        for (var c = 0; c < hP.length; c++) profile[hP[c]] = vP[i][c];
        break;
      }
    }
  }

  // their task/LIP submissions + a simple streak (distinct days submitted)
  var subs = [], days = {};
  var tk = ss.getSheetByName(TABS.tasks);
  if (tk && tk.getLastRow() >= 2) {
    var hT = tk.getRange(1, 1, 1, tk.getLastColumn()).getValues()[0];
    var vT = tk.getRange(2, 1, tk.getLastRow() - 1, tk.getLastColumn()).getValues();
    for (var j = 0; j < vT.length; j++) {
      if (String(vT[j][1]).trim().toLowerCase() === target) { // col B = Email
        var row = {};
        for (var k = 0; k < hT.length; k++) row[hT[k]] = vT[j][k];
        subs.push(row);
        if (row["Day"]) days[row["Day"]] = true;
      }
    }
  }

  return {
    email: email,
    enrolled: isEnrolled(email),
    userId: lookupUserId(email),
    profile: profile,
    submissions: subs,
    streak: Object.keys(days).length,
  };
}

// Resolve a submission's email → canonical UserID from Registrations_Deduped.
function lookupUserId(email) {
  if (!email) return "unmatched";
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.deduped);
  var last = sh.getLastRow();
  if (last < 2) return "unmatched";
  var emails = sh.getRange(2, 3, last - 1, 1).getValues(); // col C
  var ids = sh.getRange(2, 1, last - 1, 1).getValues();    // col A
  var target = String(email).trim().toLowerCase();
  for (var i = 0; i < emails.length; i++) {
    if (String(emails[i][0]).trim().toLowerCase() === target) return ids[i][0];
  }
  return "unmatched";
}

/* --------------------------- read API ----------------------------- */
function doGet(e) {
  var p = (e && e.parameter) ? e.parameter : {};

  // --- token-gated analysis reads (used by Claude Code / analysis scripts) ---
  if (p.action === "enrolledList") {
    if (p.token !== API_TOKEN) return json({ ok: false, error: "unauthorized" });
    return json({ ok: true, enrolled: getEnrolledList() });
  }
  if (p.action === "user") {
    if (p.token !== API_TOKEN) return json({ ok: false, error: "unauthorized" });
    return json({ ok: true, user: getUserData(p.email) });
  }

  // Enrolment check used by the website: /exec?email=someone@example.com
  var email = p.email || null;
  if (email) {
    return json({ ok: true, email: email, enrolled: isEnrolled(email), userId: lookupUserId(email) });
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var raw = ss.getSheetByName(TABS.raw);
  var dd = ss.getSheetByName(TABS.deduped);
  return json({
    ok: true,
    registrations: raw ? Math.max(0, raw.getLastRow() - 1) : 0,
    // Count real emails — the dedupe ARRAYFORMULA fills blank rows with "", so getLastRow() over-counts.
    uniquePeople: countNonEmpty(dd, 3), // col C = Email
  });
}

function countNonEmpty(sheet, col) {
  if (!sheet) return 0;
  var last = sheet.getLastRow();
  if (last < 2) return 0;
  var vals = sheet.getRange(2, col, last - 1, 1).getValues();
  var n = 0;
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]).trim() !== "") n++;
  return n;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ------------------- templatized email automation ------------------- */
// Fixed templates with the name merged in. Add more types here as needed.
function emailTemplate(type, name, extra) {
  var first = (String(name || "").trim().split(" ")[0]) || "there";
  extra = extra || {};
  if (type === "Registration confirmation") {
    return {
      subject: "We've got your application, " + first + " ✅",
      body: "Hi " + first + ",\n\nThanks for applying to the Sunstone AI Bootcamp — we've received your "
        + "application and our team will review it shortly. You'll hear back by email.\n\n"
        + "If you didn't get this confirmation within ~15 minutes, just re-register.\n\n— Team Sunstone",
    };
  }
  if (type === "Enrollment confirmation") {
    var lines = [
      "Congratulations " + first + "!",
      "",
      "You've been selected for the Sunstone AI Bootcamp cohort. It's an intensive, onsite 5-day build — "
        + "you'll ship a real AI product and kick off your capstone project.",
      "",
    ];
    if (COMMUNITY_INVITE_URL) {
      lines.push("First step — join your cohort group (introduce yourself!):", COMMUNITY_INVITE_URL, "");
    }
    if (SITE_URL) {
      lines.push("Your schedule and Day 0 materials live here:", SITE_URL + "/bootcamp", "");
    } else {
      lines.push("We'll share your schedule and Day 0 materials shortly.", "");
    }
    lines.push("See you in the cohort,", "— Team Sunstone");
    return {
      subject: "You're in, " + first + " 🎉",
      body: lines.join("\n"),
    };
  }
  if (type === "Task receipt") {
    var day = extra.day || "your latest";
    return {
      subject: "Got your " + day + " submission ✅",
      body: "Hi " + first + ",\n\nWe've received your " + day + " submission. Nice work keeping the streak "
        + "alive — keep building!\n\n— Team Sunstone",
    };
  }
  return { subject: "Sunstone AI Bootcamp", body: "Hi " + first + "," };
}

// Next writable row in an email tab = the row after the last row that has a Date in column A.
// (Uses column A as the row-presence signal, so leftover checkboxes/formatting in other columns
// can't mislead it the way getLastRow() does.)
function emailNextRow(sheet) {
  var colA = sheet.getRange(1, 1, sheet.getMaxRows(), 1).getValues();
  var last = 1; // header row
  for (var i = 1; i < colA.length; i++) if (String(colA[i][0]).trim() !== "") last = i + 1;
  return last + 1;
}

// A checkbox data-validation rule. Applied per-row to the HITL cell — it makes the cell a tickbox
// without writing any value, so it never inflates getLastRow / emailNextRow.
function checkboxRule() {
  return SpreadsheetApp.newDataValidation().requireCheckbox().build();
}

// Append a templatized email row; auto-send immediately if AUTO_SEND_TEMPLATIZED.
function queueTemplatized(type, email, name, userId, extra) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.templatized);
  if (!sh || !email) return;
  var t = emailTemplate(type, name, extra);
  // cols: Date | Type | UserID | Email | Subject | Body | Why | HITL | Sent? | Sent At
  var row = emailNextRow(sh);
  sh.getRange(row, 1, 1, 10).setValues([[new Date(), type, userId || "", email, t.subject, t.body, "", AUTO_SEND_TEMPLATIZED, "", ""]]);
  sh.getRange(row, 8).setDataValidation(checkboxRule()); // HITL tickbox (value preserved)
  if (AUTO_SEND_TEMPLATIZED) sendEmailRow(sh, row);
}

// Send the email described by a row in an email tab, then stamp Sent? + Sent At.
function sendEmailRow(sheet, row) {
  var v = sheet.getRange(row, 1, 1, 10).getValues()[0];
  var email = String(v[3] || "").trim();   // col D
  var subject = v[4], body = v[5];          // cols E, F
  var sent = String(v[8] || "").trim();     // col I
  if (!email || sent.toLowerCase() === "yes") return;
  try {
    MailApp.sendEmail({ to: email, subject: subject, body: body, name: FROM_NAME });
    sheet.getRange(row, 9).setValue("yes");
    sheet.getRange(row, 10).setValue(new Date());
  } catch (err) {
    sheet.getRange(row, 9).setValue("error: " + err);
  }
}

// Has this (type, email) already been queued in Templatized_Emails? (dedupe enrollment confirmations)
function alreadyQueued(type, email) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.templatized);
  if (!sh || sh.getLastRow() < 2) return false;
  var rows = sh.getRange(2, 2, sh.getLastRow() - 1, 3).getValues(); // Type, UserID, Email
  var t = String(email).trim().toLowerCase();
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === type && String(rows[i][2]).trim().toLowerCase() === t) return true;
  }
  return false;
}

function lookupName(email) {
  if (!email) return "";
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS.deduped);
  if (!sh || sh.getLastRow() < 2) return "";
  var emails = sh.getRange(2, 3, sh.getLastRow() - 1, 1).getValues();
  var names = sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues();
  var t = String(email).trim().toLowerCase();
  for (var i = 0; i < emails.length; i++) if (String(emails[i][0]).trim().toLowerCase() === t) return names[i][0];
  return "";
}

// Installable onEdit trigger: fires the enrollment email, and sends any email row when HITL is ticked.
function onEditInstallable(e) {
  try {
    if (!e || !e.range) return;
    var sh = e.range.getSheet();
    var name = sh.getName();
    var col = e.range.getColumn();
    var row = e.range.getRow();
    if (row < 2) return;

    // Enrollment: typing "Pass" in Gate_Test's Test column (col 4) → queue the enrollment confirmation.
    if (name === TABS.gate && col === 4) {
      if (String(e.range.getValue() || "").trim().toLowerCase() === "pass") {
        var r = sh.getRange(row, 1, 1, 3).getValues()[0]; // UserID, Name, Email
        if (r[2] && !alreadyQueued("Enrollment confirmation", r[2])) {
          queueTemplatized("Enrollment confirmation", r[2], r[1], r[0], {});
        }
      }
      return;
    }

    // HITL send: ticking the HITL checkbox (col 8) on an email tab sends that row.
    if ((name === TABS.templatized || name === TABS.personalized) && col === 8) {
      if (e.range.getValue() === true) sendEmailRow(sh, row);
    }
  } catch (err) {
    /* never block an edit */
  }
}

// Create the installable onEdit trigger (idempotent — removes any prior copy first).
function installTriggers() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var existing = ScriptApp.getProjectTriggers();
  for (var i = 0; i < existing.length; i++) {
    if (existing[i].getHandlerFunction() === "onEditInstallable") ScriptApp.deleteTrigger(existing[i]);
  }
  ScriptApp.newTrigger("onEditInstallable").forSpreadsheet(ss).onEdit().create();
}

// ONE-TIME repair for a sheet built with the old pre-inserted checkboxes (which scattered email
// rows to the bottom). Strips checkbox validations from the email tabs and rewrites the real rows
// contiguously from row 2. Idempotent — safe to run again. Run it once from the editor (▶ repairEmailTabs).
function repairEmailTabs() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  [TABS.templatized, TABS.personalized, TABS.marketing].forEach(function (name) {
    var sh = ss.getSheetByName(name);
    if (!sh) return;
    var w = sh.getLastColumn();
    var n = sh.getMaxRows();
    var vals = sh.getRange(1, 1, n, w).getValues();
    var keep = [];
    for (var i = 1; i < vals.length; i++) if (String(vals[i][0]).trim() !== "") keep.push(vals[i]);
    var body = sh.getRange(2, 1, n - 1, w);
    body.clearContent();
    body.clearDataValidations();
    if (keep.length) {
      sh.getRange(2, 1, keep.length, w).setValues(keep);
      var hitlCol = (name === TABS.marketing) ? 5 : 8; // HITL column per tab
      sh.getRange(2, hitlCol, keep.length, 1).setDataValidation(checkboxRule());
    }
  });
  ss.toast("Email tabs repaired — rows are contiguous from the top.", "Sunstone", 5);
}
