import { Shot } from '@/components/guides/Shot';
import type { GuideMeta } from '@/lib/guides';

const img = (name: string) => `/guides/online-al-paper-class/${name}`;

export const guide: GuideMeta = {
  slug: 'online-al-paper-class',
  title: "How to Run an Online A/L Paper Class: A Tutor's Guide",
  description:
    'Give the paper, keep time, discuss every question on the paper itself, and share the recording only with your class. A step-by-step guide for A/L tutors.',
  h1: 'How to run an online A/L paper class',
  summary:
    'To run an A/L paper class online, release the paper at a set time, let students write it on paper under a timer, then collect photos of their answers. In the discussion, open the same paper on a shared whiteboard and work each question on it live. Record the discussion and share it only with students who paid.',
  market: 'LK',
  status: 'published',
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
  author: {
    name: 'R. Lakshan',
    bio: 'R. Lakshan holds a BSc in Engineering, specialising in Computer Engineering, and has taught A/L Combined Maths online for more than five years, running theory and paper classes for students across Sri Lanka. Lakshan also builds HeloZy, the online classroom used in this guide.',
  },
  faq: [
    {
      q: "Can I run a paper class on Zoom's free plan?",
      a: 'Only a short one. On the free Basic plan, Zoom ends every meeting at 40 minutes, including one-to-one meetings. A full paper discussion usually runs much longer, so you would have to restart the meeting several times.',
    },
    {
      q: 'Do my students need a laptop?',
      a: 'No. Students can join from a phone in the browser and write their answers on paper as usual. A laptop or tablet makes the board bigger, but it is not required.',
    },
    {
      q: 'Do I need a drawing tablet to teach a paper class online?',
      a: 'It helps, but you can start without one. HeloZy works with a mouse, a drawing tablet, an iPad with Apple Pencil or an Android stylus. Many tutors start with a mouse and add a cheap tablet later.',
    },
    {
      q: 'Can I use my own model paper instead of a past paper?',
      a: 'Yes. Open your own model paper as a PDF or an image on the board, the same way you would open a past paper.',
    },
    {
      q: 'How do I stop students who did not pay from joining?',
      a: 'Approve each student before they can enter, add a passcode, use the waiting room, and lock the room once class has started. Then a forwarded link is not enough to get in.',
    },
  ],
  // Recording checked end to end on 7 Dec 2026 (6-minute class recording plays). The 300 kbps figure is
  // left out of the mobile-data section until the network test is re-run.
  checks: [],
};

export default function Body() {
  return (
    <>
      <h2>What is an online paper class?</h2>
      <p>
        A paper class is timed practice on a full past paper or model paper, followed by a discussion of every
        question. Online, the practice happens at home and the discussion happens live. The discussion is what students
        really pay for, so that is where most of this guide goes.
      </p>
      <p>
        Theory classes teach the lesson. Paper classes teach the exam: how much time a question deserves, where the
        marks are, and which trap catches half the class every year.
      </p>

      <h2>What do you need before your first online paper class?</h2>
      <p>
        You need six things: the paper as a PDF, the marking scheme, a start time and a time limit, a way for students
        to send their answers, a live classroom with a whiteboard you can write on, and a recording of the discussion.
        Most tutors already have the first four.
      </p>
      <ul>
        <li>
          <strong>The paper as a PDF.</strong> Scan it once at a good resolution. One page per page.
        </li>
        <li>
          <strong>The marking scheme.</strong> For you, not the students. Not yet.
        </li>
        <li>
          <strong>A timetable.</strong> Same day, same time every week. Students plan around it.
        </li>
        <li>
          <strong>A way to collect answers.</strong> Photos of answer sheets are fine.
        </li>
        <li>
          <strong>A classroom with a real whiteboard.</strong> You will write on the paper itself, not on a blank
          screen.
        </li>
        <li>
          <strong>Recording.</strong> Students rewatch the hard questions before the exam.
        </li>
      </ul>

      <h3>Do students need a laptop?</h3>
      <p>
        No. Students write the paper on paper, exactly as they will in the exam hall. For the discussion they join from
        a phone or laptop in the browser. Nothing to install.
      </p>

      <h3>Do you need a drawing tablet?</h3>
      <p>
        It helps, but it is not required. HeloZy works with a mouse, a drawing tablet, an iPad with Apple Pencil or an
        Android stylus. Writing a long integration with a mouse is slow, so a basic tablet is usually the first thing
        tutors buy.
      </p>

      <h2>How do you give the paper without it leaking early?</h2>
      <p>
        Release the paper at the start time, not the night before. Put it in the class files so only enrolled students
        can open it, and post a short message in your WhatsApp group that it is live. Students start the timer when it
        opens.
      </p>
      <p>
        Be honest with yourself: at home, you cannot stop a student from opening the textbook. That is fine. A paper
        class is practice. Tell students that the only person they cheat is themselves on exam day, and give marks
        privately so nobody feels shamed.
      </p>
      <Shot
        src={img('class-files-past-paper.webp')}
        width={699}
        height={500}
        alt="The Files tab of an A/L Combined Maths class in HeloZy, showing the uploaded PDF Model Paper 1 - Combined Maths"
        caption="Release the paper in the class files at the start time."
      />

      <h2>How do you collect and mark the answers?</h2>
      <p>
        Ask students to photograph each answer page in order and send them as one set, named with their index number.
        Mark against the scheme, and keep a short list of the mistakes you saw most often. That list becomes the plan
        for your discussion.
      </p>
      <ul>
        <li>One clear photo per page, taken from above, in daylight if possible.</li>
        <li>A deadline: for example, one hour after the paper ends.</li>
        <li>Your list of common mistakes, by question number.</li>
      </ul>

      <h2>How do you run the discussion so students actually follow?</h2>
      <p className="lead">
        Open the paper itself on the whiteboard and work through it page by page. Circle the key word, underline the
        trap, and write the working on the paper, the way you would in front of a real class. Students follow the
        same page they just wrote.
      </p>
      <p>
        In HeloZy, a PDF opens on the board one page per board page. You write on top of it with the pen, highlighter,
        shapes and arrows, and you can switch to graph paper or a blank page when a question needs more room.
      </p>
      <Shot
        src={img('paper-on-board.webp')}
        width={800}
        height={679}
        alt="A Combined Maths model paper on the HeloZy whiteboard during a live, recorded class: y = x² sin x circled in red, dy/dx highlighted, a red arrow and the note Two cases! on Q3, typed working, handwritten answers in blue and green ticks"
        caption="Write on the paper itself, not on a blank screen. (A HeloZy demo paper, not an official past paper.)"
      />

      <h3>Why isn't sharing your screen enough?</h3>
      <p>
        When you share a PDF reader, you can point with the mouse but you cannot write on the page. Students lose their
        place, and the working lives only in your head. On a whiteboard, the working stays on the page, and you can
        export the board as a PDF for the class afterwards.
      </p>

      <h3>How do you show the clean final answer?</h3>
      <p>
        Once the messy working is done, type the clean version with the equation editor. It sits on the board as
        neat maths that students can read on a small phone screen.
      </p>
      <Shot
        src={img('equation-editor.webp')}
        width={517}
        height={380}
        alt="The HeloZy Add an equation dialog with dy/dx = 2x sin x + x² cos x typed in, ready to add to the board"
      />

      <h3>A worked example</h3>
      <Shot
        src={img('worked-example.webp')}
        width={400}
        height={245}
        alt="Worked answers on the board: Q3 solved as −5 < 2x − 3 < 5 so −1 < x < 4, Q4 worked step by step to s = 10 m, and Q5 answered by hand as xeˣ − eˣ + C"
        caption="Q4 worked step by step: a = −g sin 30° = −5 m s⁻², v² = u² + 2as, so s = 10 m."
      />

      <h2>How do you keep the class to students who paid?</h2>
      <p>
        Approve each student before they can enter, add a passcode, keep the waiting room on, and lock the room once
        class has started. A forwarded link alone is then not enough to get in. You know who is in your class, and the
        &ldquo;40 paid, 55 joined&rdquo; problem goes away.
      </p>
      <Shot
        src={img('class-access-settings.webp')}
        width={783}
        height={500}
        alt="HeloZy class settings: new students need the tutor's approval, waiting room on, downloads off, and an optional 4 to 8 digit live-class passcode"
        caption="Class settings: approval, waiting room and passcode."
      />

      <h2>How do you manage your students and subjects in one place?</h2>
      <p>
        Give every batch its own class, with its subject, level and a short description, and keep its students, files,
        recordings and announcements inside it. HeloZy works like a small learning system built for tutors: one page
        per class, and one list of all the classes you teach.
      </p>
      <ul>
        <li>
          <strong>One class per batch or subject.</strong> Combined Maths for the 2027 batch, Physics revision, a
          weekend paper class. Each has its own name, subject, level and colour, and all of them sit on your Teaching
          page.
        </li>
        <li>
          <strong>Your student list, kept for you.</strong> Students who join with the class link wait for your
          approval. Students you invite by email, or by uploading a CSV list, join straight away. Remove anyone with
          one click.
        </li>
        <li>
          <strong>Everything for the class in one place.</strong> Files, recordings, announcements and past live
          classes each have their own tab, so nobody asks &ldquo;Sir, can you send it again?&rdquo;
        </li>
        <li>
          <strong>Attendance takes itself.</strong> Every live class records who joined, so there is no roll call.
        </li>
        <li>
          <strong>Students see only their classes.</strong> On their Learning page, each student sees the classes they
          are in and nothing else.
        </li>
      </ul>
      <Shot
        src={img('class-details.webp')}
        width={635}
        height={565}
        alt="HeloZy class details: class name A/L Combined Maths 27, subject Combined Maths, level A/L 2027, a description of the weekly theory and paper classes, and a class colour"
        caption="Each class keeps its own subject, level and description."
      />
      <Shot
        src={img('students-invite.webp')}
        width={675}
        height={569}
        alt="The Students tab of an A/L Combined Maths class, with tabs for Class, Files, Recordings, Announcements, Students and Settings, and an Invite by email box that accepts pasted addresses or a CSV upload"
        caption="Add a whole batch at once: paste email addresses or upload a CSV."
      />

      <h2>Should you record the discussion, and who should see it?</h2>
      <p>
        Yes. Students rewatch the hard questions in the weeks before the exam. In HeloZy a recording stays private
        until you share it. You can share it with enrolled students only, set an expiry date and turn downloads off.
      </p>
      <p>
        Students can rewatch at 0.5× to 2×, skip back 10 seconds to catch a step again, and pick up where they stopped.
      </p>
      <Shot
        src={img('past-class-recording.webp')}
        width={635}
        height={166}
        alt="Past live classes on the class page: an 8 minute class with a private recording and the saved board"
        caption="When class ends, the recording and the board wait on the class page."
      />
      <Shot
        src={img('recording-sharing.webp')}
        width={783}
        height={612}
        alt="A HeloZy recording that only the tutor can see, with a Share with class button, and settings for who can watch (only students in the class) and whether students can download"
        caption="A new recording is private until you press Share with class."
      />

      <h2>What about students on mobile data or a weak signal?</h2>
      <p>
        Many students join from a phone, on mobile data, from a room with one bar of signal. Students start with their
        camera off, and low-bandwidth mode keeps weak connections in the lesson. If a student drops out, the recording
        catches them up.
      </p>

      <h2>A simple weekly paper-class routine</h2>
      <div className="guide__table">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>You</th>
              <th>Students</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Paper day, start time</td>
              <td>Release the paper in the class files. Post in the WhatsApp group.</td>
              <td>Write the paper on paper, under the timer.</td>
            </tr>
            <tr>
              <td>Paper day, +1 hour</td>
              <td>Collect photos of answers.</td>
              <td>Send photos, named by index number.</td>
            </tr>
            <tr>
              <td>Before the discussion</td>
              <td>Mark. List the common mistakes by question.</td>
              <td>Wait for their marks.</td>
            </tr>
            <tr>
              <td>Discussion class</td>
              <td>Open the paper on the board. Work every question. Record.</td>
              <td>Follow on the same page. Ask about anything they got wrong.</td>
            </tr>
            <tr>
              <td>After class</td>
              <td>Share the recording with the class. Export the board as a PDF.</td>
              <td>Rewatch the questions they got wrong.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
