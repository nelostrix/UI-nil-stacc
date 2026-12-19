import reference from "@/data/arm-reference.json";

export const dynamic = "force-static";

export function GET() {
    const rows = reference.points.flatMap(({x, y, z, pd, bias}, i) => [pd, bias].map((trial, j) =>
        [i+1, x, y, z, j ? "bias-corrected" : "standard-pd", trial.error, trial.settled, trial.pass].join(",")));
    return new Response(["target,x_mm,y_mm,z_mm,controller,error_mm,settled_s,passed", ...rows, ""].join("\r\n"),
        {headers: {"Content-Type": "text/csv"}});
}
