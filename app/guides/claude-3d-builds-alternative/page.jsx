import Link from 'next/link';
import GuidePage, { guideMetadata } from '../../../components/GuidePage';
import PromptBox from '../../../components/PromptBox';
import YouTubeVideo from '../../../components/YouTubeVideo';
import { SITE_URL } from '../../../lib/site';

// Comparison "SOMA vs. Claude 3D Builds": for people who search for an alternative to 3D Builds. SOMA is "the open-source
// alternative", not "better": no points and no winner. Facts about 3D Builds only from Anthropic's two pages below. What
// they do not mention is "Not listed", never "No". 3D Builds is a beta: read both pages again before changing anything
// here, then update CHECKED and `modified` (also in lib/guides.js).
const HELP_PAGE = 'https://support.claude.com/en/articles/19151300';
const ANNOUNCEMENT = 'https://claude.com/resources/articles/claude-3d-builds';
const CHECKED = 'January 1, 2027';

const GUIDE = {
  path: '/guides/claude-3d-builds-alternative/',
  title: 'Claude 3D Builds alternative: SOMA compared',
  heading: 'SOMA vs. Claude 3D Builds: the open-source alternative',
  description: 'Looking for an open-source alternative to Claude 3D Builds? SOMA compared side by side: price, AI models, file formats, code, physics, and which one fits you.',
  published: '2027-01-01',
  modified: '2027-01-01',
  image: { src: '/images/guides/claude-3d-builds-alternative/cover.webp', width: 1280, height: 720, alt: 'A walking machine designed by an AI agent in SOMA, the open-source alternative to Claude 3D Builds' },
  about: ['Computer-aided design', 'Artificial intelligence', 'Open-source software', '3D printing'],
};

export const metadata = guideMetadata(GUIDE);

const VIDEO = {
  id: 'drDsdVRvb6Y',
  title: 'The Open Source Alternative to Claude 3D Builds',
  url: 'https://www.youtube.com/watch?v=drDsdVRvb6Y',
  cover: GUIDE.image.src,
};

const NOT_LISTED = 'Not listed';

// [what, Claude 3D Builds, SOMA]
const ROWS = [
  ['What it is', 'A type of artifact in the Claude apps, in beta', 'A desktop CAD app with an AI agent'],
  ['Source code', 'Closed', 'Open, GPL-3.0'],
  ['AI', 'Claude', 'Your choice: the built-in SOMA AI with models from OpenAI, Anthropic, Google and others, or an agent such as Claude Code, Codex, OpenCode or Gemini CLI'],
  ['Price', 'Part of the Claude Pro, Max and Ultra plans, counts toward their usage limits', 'SOMA is free, you bring your own AI plan or API key'],
  ['Runs on', 'Web, Claude Desktop, iOS and Android, nothing to install', 'Windows, macOS (Apple Silicon) and Linux, as an app on your computer'],
  ['Start from', 'A description, a photo or sketch, a CAD file', 'A description, a photo or sketch, a CAD file'],
  ['Opens', 'STEP, STL, 3MF and OBJ, also DXF and SVG through the chat', 'STEP, STL, 3MF, AMF, OBJ and FreeCAD files, CadQuery scripts'],
  ['Export for printing and CAD', 'STL, 3MF, STEP', 'STL, 3MF, STEP'],
  ['More export formats', NOT_LISTED, 'DXF and SVG, GLB and OBJ, IGES, CadQuery script'],
  ['The model as code', NOT_LISTED, 'Yes, Python with CadQuery'],
  ['Technical drawings', `${NOT_LISTED}; printable templates for building with other materials`, 'PDF and DXF, with views, sections and dimensions'],
  ['Change a size', 'Type a new value for a part', 'Move a slider, or change the number in the code'],
  ['Point at what to change', 'Click or circle a spot, comment on the design', 'Click a part, draw on the 3D view'],
  ['Draw shapes by hand', 'Yes', 'No, changes go through the AI, the sliders or the code'],
  ['Measure, section, explode', 'Yes', 'Yes'],
  ['Motion', 'A scene with simulated physics to try the design in', 'Computed animations of mechanisms, no physics simulation'],
  ['Strength', 'Stress tests that estimate whether a part bends or breaks', 'Strength analysis with finite elements (CalculiX)'],
  ['Earlier versions', 'Yes', 'Yes, stored in the model file'],
  ['Sharing', 'With a link, like any artifact', 'As a file, there is no share link'],
];

const FAQ = [
  {
    q: 'Is there an open-source alternative to Claude 3D Builds?',
    a: 'Yes. SOMA is a free, open-source desktop CAD app (GPL-3.0) in which an AI agent designs 3D parts from a description, a sketch or a photo. It works with the AI of your choice, gives you the CadQuery code of the model, and exports STL, 3MF, STEP, DXF, GLB and technical drawings. It runs on Windows, macOS and Linux.',
  },
  {
    q: 'Can I use Claude in SOMA?',
    a: 'Yes, in two ways. Claude Code runs in SOMA\'s terminal next to the 3D view, with your own subscription and settings. Or you use SOMA AI, the agent built into SOMA, with an Anthropic API key. You can switch to another agent or model later and keep working on the same design.',
  },
  {
    q: 'Do I need a Claude subscription to use SOMA?',
    a: 'No. SOMA itself is free. The AI needs a plan or key of your own, but it does not have to be Claude: a ChatGPT Plus or Pro plan works too, and so does an API key from OpenAI, Google Gemini, OpenRouter or OpenCode.',
  },
  {
    q: 'Which file formats does Claude 3D Builds export?',
    a: `According to Anthropic's help page (read on ${CHECKED}), 3D Builds exports STL, 3MF and STEP. STEP files keep the shapes but not the feature history. SOMA exports the same three formats, and also DXF, SVG, GLB, OBJ, IGES, PDF drawings and the model's CadQuery code.`,
  },
  {
    q: 'Can I open a design from Claude 3D Builds in SOMA?',
    a: 'Through a STEP file: 3D Builds exports STEP, and SOMA imports STEP files. You get the exact shapes, not the steps that made them, so ask the agent in SOMA to add to the part or to rebuild it with adjustable sizes. We have not tried it with a file from 3D Builds ourselves.',
  },
  {
    q: 'Is SOMA better than Claude 3D Builds?',
    a: 'It depends on what you need. 3D Builds fits if you have a Claude plan and want to design in the browser or on your phone without installing anything, or try the design in a physics scene. SOMA fits if you want open source, your own choice of AI, the code of your model, or formats such as DXF and GLB and technical drawings.',
  },
];

const extraData = [{
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: VIDEO.title,
  description: 'Claude Code builds a walking machine with more than 180 parts in SOMA, then an open model adds to it, followed by a comparison of SOMA and Claude 3D Builds.',
  thumbnailUrl: `${SITE_URL}${VIDEO.cover}`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO.id}`,
  url: VIDEO.url,
  uploadDate: '2026-12-31T09:41:48+01:00',
  duration: 'PT3M2S',
}];

export default function Claude3DBuildsAlternative() {
  return <GuidePage {...GUIDE} kicker="Comparison" faq={FAQ} extraData={extraData} answer={<>
    SOMA is a free, open-source alternative to Claude 3D Builds. In both, you describe an object and an AI designs it in 3D,
    and both export STL, 3MF and STEP. 3D Builds needs no installation and simulates physics. SOMA works with the AI of your
    choice, gives you the code of your model and exports more formats.
  </>}>
    <p>
      <strong>About this comparison:</strong> this page is by the maker of SOMA, and we have not been able to test 3D Builds
      ourselves. What it says about 3D Builds comes from Anthropic&apos;s <a href={HELP_PAGE}>help page</a> and{' '}
      <a href={ANNOUNCEMENT}>announcement</a>, read on {CHECKED}. 3D Builds is a beta and may have changed since.
      &ldquo;{NOT_LISTED}&rdquo; means that these pages do not mention it, not that it is impossible.
    </p>

    <nav className="guide-toc" aria-label="On this page">
      <ol>
        <li><a href="#comparison">SOMA and Claude 3D Builds side by side</a></li>
        <li><a href="#which-one">Which one fits you</a></li>
        <li><a href="#example">An example: a walking machine with Claude Code in SOMA</a></li>
        <li><a href="#what-open-means">What open source gives you</a></li>
        <li><a href="#both">Using both</a></li>
        <li><a href="#questions">Questions</a></li>
      </ol>
    </nav>

    <h2 id="comparison">SOMA and Claude 3D Builds side by side</h2>
    <div className="guide-table compare-table">
      <table>
        <thead><tr><th scope="col">Feature</th><th scope="col">Claude 3D Builds</th><th scope="col">SOMA</th></tr></thead>
        <tbody>{ROWS.map(([what, builds, soma]) => <tr key={what}><th scope="row">{what}</th><td>{builds}</td><td>{soma}</td></tr>)}</tbody>
      </table>
    </div>
    <p>
      For both, stress results are estimates. Test parts that carry weight or matter for safety in real life, and have them
      checked by someone who knows how.
    </p>

    <h2 id="which-one">Which one fits you</h2>
    <p><strong>Claude 3D Builds</strong> fits if you:</p>
    <ul>
      <li>already have a Claude Pro, Max or Ultra plan</li>
      <li>want to design in the browser or on your phone, without installing anything</li>
      <li>want to try the object in a scene with simulated physics</li>
      <li>want to share a design with a link</li>
    </ul>
    <p><strong>SOMA</strong> fits if you:</p>
    <ul>
      <li>want open-source software and your models as files on your own computer</li>
      <li>want to choose the AI: ChatGPT, Claude, Gemini, an open model, or the coding agent you already use</li>
      <li>want the code of the model, to read, change or use in other tools</li>
      <li>need DXF for a laser cutter, GLB for Blender or a game engine, or technical drawings for a workshop</li>
    </ul>

    <h2 id="example">An example: a walking machine with Claude Code in SOMA</h2>
    <p>
      For the video below, Claude Code with Opus 5.6 ran in SOMA&apos;s terminal and got this request for a Strandbeest, the
      walking machine invented by the artist Theo Jansen:
    </p>
    <PromptBox text="Design a tabletop Strandbeest, the walking machine by Theo Jansen: eight legs, driven by one hand crank, 3D printable, with screws at the joints. Show me how it walks when the crank turns."/>
    <p>
      It asked three questions about size, screws and printer, then worked for about 20 minutes: more than 180 parts, with an
      animation of the walk. After that, a different agent took over the same model: OpenCode with DeepSeek V4.1 Flash, an open
      model, added a small flag in about 15 minutes. The walk is a computed animation, and the machine has not been printed yet.
    </p>
    <figure>
      <img src="/images/guides/claude-3d-builds-alternative/claude-code-in-soma.webp" alt="The walking machine on a table in SOMA's 3D view, with Claude Code in the terminal on the right" width="1600" height="900" loading="lazy"/>
      <figcaption>Claude Code in SOMA: the model and its walk on the left, the agent&apos;s summary on the right.</figcaption>
    </figure>
    <p>The whole run and the comparison in three minutes:</p>
    <YouTubeVideo video={VIDEO}/>

    <h2 id="what-open-means">What open source gives you</h2>
    <ul>
      <li><strong>The code of your model.</strong> Every SOMA model is Python code with CadQuery, an open-source CAD library. Change one number and the part follows. You can export it as a plain CadQuery script that runs without SOMA.</li>
      <li><strong>No tie to one AI.</strong> When a new model is better or cheaper, switch. The design, its history and its rules for the agent stay the same.</li>
      <li><strong>Files for the next step.</strong> STL and 3MF for the slicer, STEP for other CAD programs, DXF for the laser cutter, GLB for Blender and game engines, PDF drawings for the workshop.</li>
      <li><strong>Your models belong to you.</strong> SOMA is under the GPL-3.0, with an exception that makes clear that what you design and export is yours, also for commercial use.</li>
    </ul>
    <figure>
      <img src="/images/guides/claude-3d-builds-alternative/export-formats.webp" alt="SOMA's Export menu with STL, 3MF, STEP, GLB, DXF and other formats next to the model and its code" width="1600" height="900" loading="lazy"/>
      <figcaption>The Export menu in SOMA, with the code of the model on the left.</figcaption>
    </figure>
    <p>
      SOMA runs on your computer, but the AI usually does not: your agent sends what it works on to the AI provider you chose,
      under your account.
    </p>

    <h2 id="both">Using both</h2>
    <p>
      You do not have to decide for good. Both programs read and write STEP, the common format of CAD programs. An idea from
      3D Builds can go to SOMA as a STEP file, for example for a technical drawing, and a STEP file from SOMA can be dragged
      onto an open design in 3D Builds. STEP carries the exact shapes, not the history of how they were made.
    </p>
    <p>
      New to designing with AI? Start with <Link href="/guides/design-3d-model-with-ai/">how to design a 3D model with AI</Link>,
      or see <Link href="/guides/ai-cad/">the ways to use AI for CAD</Link> and{' '}
      <Link href="/community/">what people make with SOMA</Link>.
    </p>
    <p className="guide-credits">
      SOMA is not affiliated with Anthropic or Theo Jansen. Claude and 3D Builds are names of Anthropic.
    </p>
  </GuidePage>;
}
