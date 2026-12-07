import { Shot } from '@/components/guides/Shot';
import type { GuideMeta } from '@/lib/guides';

export const guide: GuideMeta = {
  slug: 'zoom-alternative-for-tutors',
  title: 'Zoom Alternatives for Tutors: Beat the 40-Minute Cut-Off',
  description:
    'Free Zoom ends lessons at 40 minutes, but the bigger cost is juggling a whiteboard app, a PDF reader and Drive uploads. How the main options compare for tutors.',
  h1: "Zoom alternatives for tutors: what to use when a meeting app isn't enough",
  summary:
    "Free Zoom stops at 40 minutes; free Meet and Teams group calls at 60. But the real cost is the extra apps: a whiteboard app, a PDF reader, Drive for recordings, a spreadsheet for students. A good alternative puts the live class, the board, your worksheets, recordings and students in one place.",
  market: 'UK',
  status: 'published',
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
  author: {
    name: 'R. Lakshan',
    bio: 'R. Lakshan holds a BSc in Engineering, specialising in Computer Engineering, and has taught A/L Combined Maths online for more than five years. Lakshan builds HeloZy, one of the tools compared in this guide, so competitor facts here come only from their own help pages.',
  },
  faq: [
    {
      q: 'Is there a free Zoom alternative with no time limit for lessons?',
      a: "Free Google Meet and free Microsoft Teams both allow 60 minutes for group calls, which is longer than Zoom's 40 but still short for many lessons. During its free beta, HeloZy doesn't cut a lesson off, within a beta allowance of 40 live-class hours a month.",
    },
    {
      q: 'Can I use free Zoom for one-to-one tutoring?',
      a: 'Only for short lessons. Zoom ends every meeting hosted on a free Basic account at 40 minutes, including one-to-one meetings.',
    },
    {
      q: 'Do my students need to download anything to join HeloZy?',
      a: 'No. Students tap the class link and join in Chrome, Edge, Safari or Firefox, on a laptop, tablet or phone.',
    },
    {
      q: 'Is HeloZy free?',
      a: 'Yes, during the beta.',
    },
  ],
  // Competitor facts re-checked against vendor help pages on 7 Dec 2026. The founding-tutor offer is left out
  // until the owner confirms it (LANDING_PAGE_COPY.md).
  checks: [],
};

const checked = '7 December 2026';

export default function Body() {
  return (
    <>
      <h2>Why are tutors looking for a Zoom alternative?</h2>
      <p>
        Most tutors start on a free meeting app, and most hit the same wall: the lesson is cut off just as the hard
        question starts. But the time limit is the smaller problem. The bigger one is everything you bolt on around the
        meeting app to actually run a class.
      </p>
      <ul>
        <li>
          <strong>A separate whiteboard app</strong>, because the board inside a meeting app is very basic and lacks the
          tools teachers need, such as writing on your own PDFs, graph paper and an equation editor.
        </li>
        <li>
          <strong>A PDF reader</strong>, so you can share your screen and point at the worksheet with the mouse, without
          being able to write on it.
        </li>
        <li>
          <strong>Google Drive or YouTube for recordings</strong>: download the file, upload it, set the sharing,
          paste the link in the group. Every week.
        </li>
        <li>
          <strong>A spreadsheet or a WhatsApp list</strong> to know who is in the class and who has paid, and a link
          that still reaches people who didn&rsquo;t.
        </li>
        <li>
          <strong>Reminders and attendance</strong> typed and ticked by hand.
        </li>
      </ul>
      <p>
        That isn&rsquo;t a fault in Zoom. Zoom is a strong meeting tool, and plenty of tutors pay for it happily.
        Meeting apps are simply built for meetings. A tuition class needs the meeting, the board, the worksheets, the
        recordings and the student list to work together.
      </p>

      <h2>How long can a free Zoom, Google Meet or Teams lesson last?</h2>
      <p>
        On the free plans: Zoom ends every meeting at 40 minutes, one-to-one included. Google Meet ends group calls with
        three or more people at 60 minutes, while one-to-one calls can run up to 24 hours. Microsoft Teams Free ends
        group meetings at 60 minutes and allows one-to-one meetings of up to 30 hours.
      </p>
      <div className="guide__table">
        <table>
          <thead>
            <tr>
              <th>Free plan</th>
              <th>Group lesson</th>
              <th>One-to-one lesson</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Zoom (Basic)</td>
              <td>40 minutes</td>
              <td>40 minutes</td>
              <td>
                <a href="https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0067966">Zoom support</a>
              </td>
            </tr>
            <tr>
              <td>Google Meet (personal account)</td>
              <td>60 minutes</td>
              <td>Up to 24 hours on a computer</td>
              <td>
                <a href="https://support.google.com/meet/answer/7317473?hl=en">Google Meet Help</a>
              </td>
            </tr>
            <tr>
              <td>Microsoft Teams Free</td>
              <td>60 minutes</td>
              <td>Up to 30 hours</td>
              <td>
                <a href="https://www.microsoft.com/en-us/microsoft-teams/free">Microsoft Teams Free</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="guide__source">Checked on {checked}. Plans change: follow the links for the latest limits.</p>

      <h2>What should a tutor look for in a Zoom alternative?</h2>
      <p>
        Look past the time limit. A good platform for lessons lets you write on your own worksheets, keeps your class
        to the students who enrolled, records privately, reminds students for you and works on a phone with weak
        signal. Use this checklist when you try a tool.
      </p>
      <ol>
        <li>
          <strong>Lesson length</strong> that fits your lesson, not a meeting.
        </li>
        <li>
          <strong>A whiteboard you can write on</strong>, including your own PDFs and past papers.
        </li>
        <li>
          <strong>Maths tools:</strong> typed equations and graph paper.
        </li>
        <li>
          <strong>Control of who gets in:</strong> approve students, passcode, waiting room, lock.
        </li>
        <li>
          <strong>Private recordings</strong> that you choose to share.
        </li>
        <li>
          <strong>Reminders and attendance</strong> without three extra apps.
        </li>
        <li>
          <strong>Phone-friendly</strong>, in the browser, on slow internet.
        </li>
        <li>
          <strong>Safety you can explain to parents:</strong> who is recorded, who can see it.
        </li>
      </ol>

      <h2>How do the main options compare for tutoring?</h2>
      <p>
        Zoom, Google Meet and Teams are meeting apps: excellent for video, but the whiteboard, attendance and private
        sharing of recordings need extra tools or paid plans. A classroom built for lessons puts those in one place. The
        table compares the free plans on what matters in a lesson.
      </p>
      <div className="guide__table">
        <table>
          <thead>
            <tr>
              <th>Tool (free plan)</th>
              <th>Built for</th>
              <th>Lesson length</th>
              <th>Recording</th>
              <th>Keeping strangers out</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Zoom Basic</td>
              <td>Meetings</td>
              <td>40 min</td>
              <td>
                To your computer only (desktop app); cloud recording needs a paid plan (
                <a href="https://community.zoom.com/meetings-2/can-i-record-meetings-in-the-free-version-37280">
                  Zoom community
                </a>
                )
              </td>
              <td>Waiting room, passcode</td>
            </tr>
            <tr>
              <td>Google Meet</td>
              <td>Meetings</td>
              <td>60 min (groups)</td>
              <td>
                Paid Google Workspace or Google One plans (
                <a href="https://support.google.com/meet/answer/9308681?hl=en">Google Meet Help</a>)
              </td>
              <td>
                People who aren&rsquo;t invited must ask to join, and the host lets them in (
                <a href="https://support.google.com/meet/answer/9303069?hl=en">Google Meet Help</a>)
              </td>
            </tr>
            <tr>
              <td>Microsoft Teams Free</td>
              <td>Meetings and chat</td>
              <td>60 min (groups)</td>
              <td>
                Needs a Microsoft 365 Personal, Family or Premium subscription (
                <a href="https://support.microsoft.com/en-us/teams/free/meetings/manage-meeting-and-call-recordings-in-microsoft-teams-free">
                  Microsoft support
                </a>
                )
              </td>
              <td>
                Lobby (
                <a href="https://support.microsoft.com/en-us/teams/free/meetings/meeting-roles-and-options-in-microsoft-teams-free">
                  Microsoft support
                </a>
                )
              </td>
            </tr>
            <tr className="us">
              <td>HeloZy (free beta)</td>
              <td>Lessons</td>
              <td>No cut-off during the beta (40 live-class hours a month)</td>
              <td>One click, private until you share; enrolled students only, expiry date, downloads on or off</td>
              <td>Approve each student, passcode, waiting room, lock the room</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="guide__source">
        Checked on {checked}. We make HeloZy, so we have kept competitor facts to what their own pages say.
      </p>

      <h2>Zoom or Google Meet for tutoring: which is better?</h2>
      <p>
        For short one-to-one lessons, free Google Meet is the more generous: one-to-one calls run far longer than
        Zoom&rsquo;s 40 minutes. For group lessons, both free plans are short, at 40 and 60 minutes. If you need longer
        group lessons, you will pay for a plan or move to a tool built for classes.
      </p>

      <h2>When is a dedicated online classroom worth it?</h2>
      <p>
        When you teach groups every week with worksheets and past papers, a classroom built for lessons saves real
        time. When you run the odd one-off chat, or you already pay for Zoom and are happy, a meeting app is fine.
      </p>
      <ul>
        <li>Worth it: weekly group classes, paper classes, students paying per month, recordings for revision.</li>
        <li>Not needed: occasional one-to-one help, or a single parent meeting.</li>
      </ul>

      <h2>What does an all-in-one online classroom replace?</h2>
      <p>
        Meeting apps were built for meetings. HeloZy is built for lessons: the live class, a maths whiteboard, your
        worksheets, recordings, students and reminders in one place, from one link. Less time switching apps and
        uploading files means more time teaching, and each class keeps its own settings, so you run it your way.
      </p>
      <div className="guide__table">
        <table>
          <thead>
            <tr>
              <th>The job</th>
              <th>With a meeting app</th>
              <th>With HeloZy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Teach live</td>
              <td>Meeting app, cut off on the free plan</td>
              <td>Live class from one link, no cut-off during the beta</td>
            </tr>
            <tr>
              <td>Work through a worksheet</td>
              <td>Open it in a PDF reader, share the screen, point with the mouse</td>
              <td>Open the PDF on the board and write on it live. No PDF reader, no screen share</td>
            </tr>
            <tr>
              <td>Maths on the board</td>
              <td>A separate whiteboard app</td>
              <td>Built in: pen, highlighter, shapes, graph paper and an equation editor</td>
            </tr>
            <tr>
              <td>Recordings</td>
              <td>Download, upload to Drive or YouTube, set sharing, paste the link</td>
              <td>Press Record. It waits on the class page, private until you share it with the class</td>
            </tr>
            <tr>
              <td>Students</td>
              <td>A spreadsheet or WhatsApp list</td>
              <td>A class list with approval, email or CSV invites, and one-click remove</td>
            </tr>
            <tr>
              <td>Keeping out students who haven&rsquo;t paid</td>
              <td>A link that gets forwarded</td>
              <td>Approve each student, passcode, waiting room, lock the room</td>
            </tr>
            <tr>
              <td>Reminders</td>
              <td>Typed by hand in the group</td>
              <td>Sent automatically, plus a message ready for your WhatsApp group</td>
            </tr>
            <tr>
              <td>Attendance</td>
              <td>Ticking names</td>
              <td>Takes itself every class</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        You share one link in your WhatsApp group, students tap it and join in the browser, and you approve who gets
        in. Then you teach on your own worksheet, record with one click, and HeloZy sends the reminders and takes the
        attendance.
      </p>
      <Shot
        src="/guides/zoom-alternative-for-tutors/class-page.webp"
        width={800}
        height={467}
        alt="A HeloZy class page for A/L Combined Maths: tabs for Class, Files, Recordings, Announcements, Students and Settings, a Start class button, the next class, a past live class with its private recording and board, and an Invite students card with a Share to WhatsApp button"
        caption="One class page: start teaching, plan the next class, find past recordings, invite students. (Link and code blurred.)"
      />
      <Shot
        src="/guides/online-al-paper-class/paper-on-board.webp"
        width={800}
        height={679}
        alt="A maths paper on the HeloZy whiteboard during a live, recorded class, with a circled expression, a highlighted line, an arrow and note, typed working and handwritten answers with ticks"
        caption="Teach on your own worksheet: write on it, type clean equations, and record it all."
      />
      <Shot
        src="/guides/zoom-alternative-for-tutors/reminders.webp"
        width={783}
        height={762}
        alt="HeloZy reminder settings: remind students 24 hours, 1 hour or 15 minutes before, an editable reminder text with class, date, time, link, passcode and files, and a preview of the message"
        caption="Reminders go out by email and phone notification, and you get a copy ready for your WhatsApp group."
      />

      <h2>How do you switch platforms without losing students?</h2>
      <p>
        Change one thing at a time. Send the new link with your usual reminder, run one short trial lesson, and keep
        the old link working for a week for anyone who missed the message.
      </p>
      <ol>
        <li>Tell students in the group a week ahead, with the date of the switch.</li>
        <li>Send the new class link with the reminder for the first lesson.</li>
        <li>Start five minutes early on the first day to help anyone stuck.</li>
        <li>Keep the old link for one week, then close it.</li>
      </ol>
    </>
  );
}
