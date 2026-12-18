"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Boxes, FileCode2, Play, Wrench } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CodeWindow from "@/components/CodeWindow";
import release from "@/data/releases.json";

const PICKING_ARM = `robot picking_arm {
    body {
        shape: box;
        dimensions: [600mm, 450mm, 250mm];
        mass: 24kg;
    }

    arm main {
        joints: 6;
        axes: [z, y, y, x, y, x];
        reach: 900mm;
        effort: 2.5Nm;
        speed: 300rpm;
        limits: [-90deg, 45deg];
    }
}`;

const PICKING_STEPS = [
    { number: "01", title: "Model the installed arm", detail: "Record the base, link dimensions, payload, gripper, joint axes and mechanical limits. Describe those values in RSS with units, then inspect the generated arm in Studio before testing motion." },
    { number: "02", title: "Capture shelf targets", detail: "Measure the pick and place positions in the cell frame and keep them in a separate target list. Include only positions the task needs; the same list can be replayed after a model or controller change." },
    { number: "03", title: "Compare controllers", detail: "Run each candidate against the same RSS revision and targets in STACC. Set an acceptance rule, such as staying within 5 mm for 100 ms, then compare steady error, settling time, unsolved targets and joint-limit misses." },
    { number: "04", title: "Validate and hand off", detail: "Choose a controller on representative selection targets, then check it on held-out positions. Trace misses to model, target or controller changes, rerun after edits, and export URDF, MJCF or a ROS 2 package for downstream work." },
];

const SHELF_TARGETS = `target_id,x_mm,y_mm,z_mm
infeed,250,0,450
front_left,124,380,450
far_right,-202,-147,450`;

const STYLED = `robot styled_quadruped {
    body { shape: box; material: carbon_fiber; }

    leg front_left  { joints: 3; reach: 350mm; class: lead_leg; }
    leg front_right { joints: 3; reach: 350mm; }

    style {
        --primary: "#22252b";
        --warning: "#ff3b30";

        body           { color: var(--primary); }
        leg            { color: "#333333"; }
        #front_left    { color: var(--warning); }  // id beats type
        .lead_leg      { emission: "yellow"; }
        sensor[type="camera"] { color: "black"; }
        joint          { material: "steel"; }
    }
}`;

const MOTORS = `arm main {
    joints: 6;                  // six-joint serial chain
    reach: 900mm;               // split evenly across segments
    axes: [z, y, y, x, y, x];
    effort: 2.5Nm;              // stall torque
    speed: 300rpm;              // no-load speed
    limits: [-90deg, 45deg];
    damping: 0.1;
}

rotor front_left { thrust: 6N; radius: 64mm; spin: ccw; }`;

const EMBEDDED: Record<"python" | "cpp" | "rust", { file: string; code: string }> = {
    python: {
        file: "scout.py",
        code: `from stacc.rss import rss

ROBOT = rss("""<<<RSS>>>
robot scout {
    chassis { shape: differential-drive; }
    wheel front_left { radius: 60mm; }
}
<<</RSS>>>""")`,
    },
    cpp: {
        file: "arm_reach.cpp",
        code: `/* <<<RSS>>>
robot reach_arm {
    body { shape: box; dimensions: [200mm, 200mm, 80mm]; mass: 5kg; }
    arm main { joints: 3; axes: [z, y, y]; reach: 600mm; material: aluminum; }
}
<<</RSS>>> */

#include "stacc_runtime.hpp"

int main() {
    stacc::Runtime rt;
    rt.load_file(__FILE__);   // the daemon reads the RSS block above
    rt.start();
}`,
    },
    rust: {
        file: "quadruped_crouch.rs",
        code: `// <<<RSS>>>
// robot dog {
//     body { shape: box; dimensions: [500mm, 250mm, 120mm]; }
//     leg front_left { joints: 3; reach: 350mm; }
// }
// <<</RSS>>>

fn main() {
    let mut rt = stacc_runtime::Runtime::new("127.0.0.1", 8766);
    rt.load_file(file!()).expect("load robot");
}`,
    },
};

// One design.rss, used from three languages.
const IMPORTS: Record<"python" | "cpp" | "rust", { file: string; code: string; note: string }> = {
    python: {
        file: "controller.py",
        note: "After import stacc.rss, a .rss file imports like a module. importlib.reload picks up edits.",
        code: `import stacc.rss
from design import robot, joints, classes, components

print(robot.name, len(joints))
for j in classes.lead_leg.joints:      # every joint tagged class: lead_leg
    print(j.name, j.limits)

components["servo_leg"]                # {"joints": 3, "reach": 0.35, ...}`,
    },
    cpp: {
        file: "controller.cpp",
        note: "NELO Studio generates design.rss.hpp from design.rss and regenerates it on every change.",
        code: `#include "stacc_runtime.hpp"
#include "design.rss.hpp"              // generated from design.rss

int main() {
    stacc::Runtime rt;
    rt.load_file("design.rss");
    std::vector<double> cmd(design::joints::count);
    cmd[design::joints::leg_front_left_1_joint] = 0.4;
    for (auto j : design::classes::lead_leg) cmd[j] = 0.2;
}`,
    },
    rust: {
        file: "controller.rs",
        note: "Same names as Rust constants, in design.rss.rs. A misspelled joint is a compile error.",
        code: `#[path = "design.rss.rs"]
mod design;                            // generated from design.rss

fn main() {
    let mut rt = stacc_runtime::Runtime::new("127.0.0.1", 8766);
    rt.load_file("design.rss").expect("load robot");
    let mut cmd = vec![0.0; design::joints::COUNT];
    cmd[design::joints::LEG_FRONT_LEFT_1_JOINT] = 0.4;
    for j in design::classes::LEAD_LEG { cmd[j] = 0.2; }
}`,
    },
};

const OUTPUTS = [
    { name: "Live simulation", detail: "MuJoCo physics in NELO Studio, reloaded as you type", pro: false, icon: Play },
    { name: "URDF", detail: "ROS model with flat colors", pro: false, icon: FileCode2 },
    { name: "SDF / Gazebo", detail: "Physically based materials with metal and roughness values", pro: false, icon: FileCode2 },
    { name: "MJCF", detail: "MuJoCo’s native format with material assets", pro: false, icon: FileCode2 },
    { name: "ROS 2 package", detail: "package.xml, CMakeLists, URDF, controllers.yaml, launch file", pro: true, icon: Boxes },
    { name: "Bill of materials", detail: "Parts, motors and sensors in CSV and Markdown", pro: true, icon: Wrench },
];

const SELECTORS = [
    { sel: "leg", what: "Element type", note: "every segment of every leg" },
    { sel: "#front_left", what: "Id", note: "one labeled limb, all its segments" },
    { sel: ".lead_leg", what: "Class", note: "anything declared class: lead_leg;" },
    { sel: 'sensor[type="lidar"]', what: "Attribute", note: "sensors by kind or metadata" },
    { sel: "var(--accent)", what: "Variable", note: "an undeclared one is a compile error" },
];

const LIMBS = [
    { limb: "leg", mount: "Under the body, at the corner its label names", grows: "down" },
    { limb: "wheel", mount: "On the named side, axle along Y", grows: "continuous joint" },
    { limb: "rotor", mount: "On top, at a corner", grows: "thrust actuator" },
    { limb: "arm / head", mount: "On top, offset by left / right / front / rear", grows: "up" },
    { limb: "gripper", mount: "At the tip of the matching arm", grows: "up" },
];

const SHM = [
    { lang: "C++", rate: "938", rtt: "1.06 ms / 1.23 ms" },
    { lang: "Rust", rate: "938", rtt: "1.06 ms / 1.26 ms" },
    { lang: "Python (separate process)", rate: "937", rtt: "1.06 ms / 1.27 ms" },
];

const LIMITS = [
    "Limbs use serial chains. Closed loops and parallel linkages are unsupported.",
    "Geometry supports boxes, cylinders, spheres and meshes. Model fillets and holes in CAD.",
    "Sensor type determines the driver. Model names like rplidar-a2 are metadata.",
    "The bill of materials lists the named parts and excludes pricing.",
];

const languages = { python: "Python", cpp: "C++", rust: "Rust" };

function Examples({ embedded }: { embedded?: boolean }) {
    const [lang, setLang] = useState<keyof typeof languages>("python");
    const example = (embedded ? EMBEDDED : IMPORTS)[lang];
    return <div>
        <div className="switch" role="group" aria-label={embedded ? "Embedded example" : "Import example"}>
            {(Object.keys(languages) as Array<keyof typeof languages>).map(id =>
                <button key={id} aria-pressed={id === lang} onClick={() => setLang(id)}>{languages[id]}</button>)}
        </div>
        <CodeWindow title={example.file} code={example.code}/>
        {!embedded && <p className="compact">{IMPORTS[lang].note}</p>}
    </div>;
}

export default function RssPage() {
    return <>
        <Nav />
        <main className="site shell guide">
            <header className="intro split">
                <div>
                    <div className="eyebrow">RSS · Language guide</div>
                    <h1>Robot Style<br/>Sheets<span>.</span></h1>
                    <p>RSS (Robot Style Sheets) is NELO’s text format for robot descriptions. Define the body, limbs, joints, sensors and materials in one readable file, then simulate, edit and export that model in Studio.</p>
                    <div className="actions">
                        <Link className="pill" href="/downloads">Get Studio <ArrowDownToLine/></Link>
                        <a className="text-link" href="#outputs">See outputs <ArrowDown/></a>
                    </div>
                </div>
                <CodeWindow title="picking_arm.rss" code={PICKING_ARM}/>
            </header>
            <nav className="guide-index divided" aria-label="In this guide">
                {[["Use case", "usecase"], ["Outputs", "outputs"], ["Materials", "materials"], ["Joints", "joints"], ["Embed", "embed"], ["Import", "import"], ["Control", "control"], ["Limits", "limits"]].map(([label, id]) =>
                    <a className="text-link" key={id} href={`#${id}`}>{label}</a>)}
            </nav>
            <section id="usecase" className="section divided">
                <div className="split">
                    <div>
                        <div className="eyebrow">Use case · warehouse picking</div>
                        <h2>Check the reach before laying out a cell.</h2>
                        <p>A fixed pick arm has to reach every required bin from its installed base position. Model that arm once in RSS, then test measured shelf positions in simulation before committing to the cell layout.</p>
                        <p>Keep the robot description, target list and controller as separate inputs. When a target misses, this makes it easier to trace the cause to the arm geometry, a joint limit, the target coordinates or the controller.</p>
                        <Link className="text-link more" href="/usecases">See other use cases <ArrowUpRight /></Link>
                    </div>
                    <ul className="steps">{PICKING_STEPS.map(({number, title, detail}) =>
                        <li key={title}><small>{number}</small><div><h3>{title}</h3><p>{detail}</p></div></li>)}</ul>
                </div>
                <div className="usecase-plan">
                    <div>
                        <div className="eyebrow">Example test plan</div>
                        <h3>Make the acceptance rule explicit.</h3>
                        <p>Use positions measured from the proposed cell layout. These sample coordinates show the input shape only; replace them with the actual bin poses and coordinate frame for the installation. This is a reach and position-control check, so review approach orientation, clearance, grasping and cycle time separately before finalizing a cell.</p>
                    </div>
                    <div className="split usecase-plan-grid">
                        <div>
                            <CodeWindow title="shelf_targets.csv" code={SHELF_TARGETS}/>
                            <p className="compact">The target list belongs to the experiment, not the RSS robot file. Keep its revision with the run so the same positions can be replayed.</p>
                        </div>
                        <div className="acceptance">
                            <div className="eyebrow">Example protocol</div>
                            <dl>
                                <div><dt>Pass rule</dt><dd>Tool position stays within 5 mm of target for 100 ms.</dd></div>
                                <div><dt>Selection</dt><dd>Choose with representative positions, for example 20 bins.</dd></div>
                                <div><dt>Validation</dt><dd>Check separately on held-out positions, for example 80 bins, after the choice is made.</dd></div>
                                <div><dt>Review</dt><dd>Inspect each miss, settling time and joint-limit event before changing the model.</dd></div>
                            </dl>
                        </div>
                    </div>
                    <div className="diagnostics">
                        <div><strong>No solution</strong><p>Check reach, base placement and the measured target frame.</p></div>
                        <div><strong>Limit hit</strong><p>Check the target approach and the RSS joint axes or limits.</p></div>
                        <div><strong>Position error</strong><p>Compare the controller response with motor and payload assumptions.</p></div>
                    </div>
                </div>
            </section>
            <section id="outputs" className="section split divided">
                <div>
                    <div className="eyebrow">Outputs</div>
                    <h2>One model,<br/>six outputs.</h2>
                    <p>Change a part once and regenerate each format from your RSS file. Write lengths, masses and angles in familiar units. The compiler converts them to SI.</p>
                    <p className="compact">ROS 2 packages and bill of materials exports include a {release.pricing.studio.trialDays}-day trial.</p>
                    <Link className="text-link more" href="/pricing">See pricing <ArrowUpRight /></Link>
                </div>
                <ul className="steps">{OUTPUTS.map(({name,detail,pro,icon: Icon}) =>
                    <li key={name}><Icon size={19}/><div><h3>{name} {pro && <small>Trial</small>}</h3><p>{detail}</p></div></li>)}</ul>
            </section>
            <section id="materials" className="section split divided">
                <div>
                    <div className="eyebrow">Materials</div>
                    <h2>Style the parts.</h2>
                    <p>Selectors set color, metallic finish and roughness. IDs take priority over classes and attributes, then types. The last rule wins a tie.</p>
                    <dl>{SELECTORS.map(({sel,what,note}) => <div key={sel}><dt>{sel}</dt><dd>{what} · {note}</dd></div>)}</dl>
                </div>
                <CodeWindow title="styled_quadruped.rss" code={STYLED}/>
            </section>
            <section id="joints" className="section split divided">
                <div>
                    <div className="eyebrow">Joints and motors</div>
                    <h2>Place each limb.</h2>
                    <p>Labels determine mounting points, with +X forward and +Y left. Set both effort and speed to model the way torque falls as a DC motor speeds up.</p>
                    <dl>{LIMBS.map(({limb,mount,grows}) => <div key={limb}><dt>{limb}</dt><dd>{mount} · {grows}</dd></div>)}</dl>
                </div>
                <CodeWindow title="Motion examples" code={MOTORS}/>
            </section>
            <section id="embed" className="section split divided">
                <div>
                    <div className="eyebrow">Embed</div>
                    <h2>Keep it in code.</h2>
                    <p>Put an RSS block inside a comment or string. Studio reads the model alongside your controller, strips comment markers and points errors back to the source line.</p>
                    <p>You can keep components and a robot in separate blocks within the same file.</p>
                </div>
                <Examples embedded/>
            </section>
            <section id="import" className="section split divided">
                <div>
                    <div className="eyebrow">Import</div>
                    <h2>Share a design.</h2>
                    <p>Import a separate <code>design.rss</code> to access joints, links, components and classes by name. Joint indices match the simulator. Studio updates the preview as you edit.</p>
                    <p>Share a component across files with <code>use &quot;parts.rss:servo_leg&quot;</code>.</p>
                </div>
                <Examples/>
            </section>
            <section id="control" className="section split divided">
                <div>
                    <div className="eyebrow">Control</div>
                    <h2>Close the loop.</h2>
                    <p>STACC exchanges commands and state through shared memory. In lockstep mode, the simulator waits for the controller at each step.</p>
                    <p className="compact">Development machine measurements with a Python runtime targeting 1,000 steps per second. Timing varies with the model and computer.</p>
                </div>
                <table>
                    <thead><tr><th>Controller</th><th>Steps/s</th><th>Round trip<br/>Median / p99</th></tr></thead>
                    <tbody>{SHM.map(({lang,rate,rtt}) => <tr key={lang}><td>{lang}</td><td>{rate}</td><td>{rtt}</td></tr>)}</tbody>
                </table>
            </section>
            <section id="limits" className="section split divided">
                <div><div className="eyebrow">Scope</div><h2>Current limits.</h2><Link href="/products" className="text-link">All products <ArrowUpRight/></Link></div>
                <ul className="steps">{LIMITS.map((limit,i) => <li key={limit}><small>0{i + 1}</small><p>{limit}</p></li>)}</ul>
            </section>
        </main>
        <Footer />
    </>;
}
