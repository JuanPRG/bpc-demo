// Pre-compiles the shaders Godot links slowly (tools/web_demo/shaders.json, made by record_shaders.js) in a hidden
// WebGL context, in parallel, while the game downloads. Chrome keeps compiled programs by their source, so the run's
// warm-up then finds them ready (Chrome on Windows, 2026-12-03: ~65 s of one-by-one links became ~10 s in the
// background). Shaders that don't match (another browser, other settings) just cost that background time.
(async () => {
	if (/Android|iPhone|iPad|Mobile/.test(navigator.userAgent)) {
		return;   // phones link these quickly, and their settings (so their shaders) differ
	}
	const gl = document.createElement("canvas").getContext("webgl2");
	const parallel = gl && gl.getExtension("KHR_parallel_shader_compile");
	if (!parallel) {
		return;   // without it, compiling here would freeze the page as long as the game's own warm-up
	}
	const response = await fetch("shaders.json");
	if (!response.ok) {
		return;
	}
	const { extensions, lines, programs } = await response.json();
	extensions.forEach((name) => gl.getExtension(name));
	const linked = programs.map((shaders) => {
		const program = gl.createProgram();
		for (const [type, ids] of shaders) {
			const shader = gl.createShader(type);
			gl.shaderSource(shader, ids.map((i) => lines[i]).join("\n"));
			gl.compileShader(shader);
			gl.attachShader(program, shader);
		}
		gl.linkProgram(program);
		return program;
	});
	while (linked.some((p) => !gl.getProgramParameter(p, parallel.COMPLETION_STATUS_KHR))) {
		await new Promise((resolve) => setTimeout(resolve, 100));
	}
	console.log(`shader_warm: ${linked.length} programs ready`);
	gl.getExtension("WEBGL_lose_context")?.loseContext();
})();
