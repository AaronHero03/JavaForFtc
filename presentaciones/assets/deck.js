/* ==========================================================================
   Minimalist 16:9 Presentation Deck Engine + Java Syntax Highlighter
   ========================================================================== */

(function () {
	const deck = document.querySelector(".deck");
	const slides = Array.from(document.querySelectorAll(".slide"));
	if (!deck || !slides.length) return;

	const SLIDE_W = 1280;
	const SLIDE_H = 720;

	/* ---------- Wrap slides in a 16:9 scaled stage ---------- */
	const stage = document.createElement("div");
	stage.className = "slide-stage";
	slides.forEach((s, idx) => {
		s.dataset.slideNum = `${String(idx + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
		stage.appendChild(s);
	});
	deck.appendChild(stage);

	function scaleStage() {
		const isFs = Boolean(document.fullscreenElement);
		const padX = isFs ? 0 : 56;
		const padY = isFs ? 0 : 106;
		const availW = Math.max(320, window.innerWidth - padX);
		const availH = Math.max(200, window.innerHeight - padY);
		const scale = Math.min(availW / SLIDE_W, availH / SLIDE_H);
		stage.style.transform = `scale(${scale})`;
	}

	window.addEventListener("resize", scaleStage);
	document.addEventListener("fullscreenchange", scaleStage);
	scaleStage();

	/* ---------- Add Theater Mode (Dark Stage) toggle button ---------- */
	const rightControls = document.querySelectorAll(
		".deck-footer .nav-controls",
	)[1];
	if (rightControls) {
		const btnTheme = document.createElement("button");
		btnTheme.className = "nav-btn";
		btnTheme.id = "btn-theater";
		btnTheme.textContent = "Modo proyector";
		btnTheme.title = "Alternar fondo oscuro de escenario (T)";
		btnTheme.addEventListener("click", toggleTheater);
		rightControls.insertBefore(btnTheme, rightControls.firstChild);
	}

	function toggleTheater() {
		document.body.classList.toggle("theater");
		const btn = document.getElementById("btn-theater");
		if (btn) {
			btn.textContent = document.body.classList.contains("theater")
				? "Fondo claro"
				: "Modo proyector";
		}
	}

	const progressFill = document.querySelector(".progress-fill");
	const counterEl = document.getElementById("slide-counter");
	const sectionLabelEl = document.getElementById("section-label");
	const btnPrev = document.getElementById("btn-prev");
	const btnNext = document.getElementById("btn-next");
	const btnOverview = document.getElementById("btn-overview");
	const btnFullscreen = document.getElementById("btn-fullscreen");

	let current = 0;

	/* ---------- Java Syntax Highlighter ---------- */
	const JAVA_KEYWORDS = new Set([
		"abstract",
		"assert",
		"break",
		"case",
		"catch",
		"class",
		"const",
		"continue",
		"default",
		"do",
		"else",
		"enum",
		"extends",
		"final",
		"finally",
		"for",
		"if",
		"implements",
		"import",
		"instanceof",
		"interface",
		"new",
		"package",
		"private",
		"protected",
		"public",
		"return",
		"static",
		"super",
		"switch",
		"this",
		"throw",
		"throws",
		"try",
		"void",
		"while",
		"true",
		"false",
		"null",
	]);

	const JAVA_TYPES = new Set([
		"int",
		"double",
		"float",
		"long",
		"short",
		"byte",
		"char",
		"boolean",
		"String",
		"Object",
		"Math",
		"System",
		"List",
		"ArrayList",
		"Override",
		"OpMode",
		"LinearOpMode",
		"DcMotor",
		"DcMotorEx",
		"Servo",
		"LynxModule",
		"ElapsedTime",
		"HardwareMap",
		"Gamepad",
		"Telemetry",
		"Pose",
		"PoseFactory",
		"Follower",
		"Path",
		"PathChain",
		"BezierLine",
		"BezierCurve",
		"Point",
		"Mecanismo",
		"MotorSimulado",
		"PosicionElevador",
		"ControladorPIDF",
		"Elevador",
		"Garra",
		"Robot",
		"EstadoGarra",
		"EstadoAuto",
		"Alianza",
		"GoBildaPinpointDriver",
		"BulkCachingMode",
		"RunMode",
		"ZeroPowerBehavior",
		"Direction",
		"Constants",
		"FollowerBuilder",
	]);

	function escapeHtml(str) {
		return str
			.replace(/&/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;");
	}

	function highlightJava(code) {
		const tokenRegex =
			/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?[fFdDlL]?\b|\b[A-Za-z_]\w*\b)/g;
		let out = "";
		let lastIndex = 0;
		let match;

		while ((match = tokenRegex.exec(code)) !== null) {
			out += escapeHtml(code.slice(lastIndex, match.index));
			const tok = match[0];

			if (tok.startsWith("//") || tok.startsWith("/*")) {
				out += `<span class="tok-cmt">${escapeHtml(tok)}</span>`;
			} else if (tok.startsWith('"') || tok.startsWith("'")) {
				out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
			} else if (tok.startsWith("@")) {
				out += `<span class="tok-ann">${escapeHtml(tok)}</span>`;
			} else if (/^\d/.test(tok)) {
				out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
			} else if (JAVA_KEYWORDS.has(tok)) {
				out += `<span class="tok-kw">${tok}</span>`;
			} else if (JAVA_TYPES.has(tok)) {
				out += `<span class="tok-type">${tok}</span>`;
			} else {
				out += escapeHtml(tok);
			}

			lastIndex = tokenRegex.lastIndex;
		}

		out += escapeHtml(code.slice(lastIndex));
		return out;
	}

	function initCodeBlocks() {
		document.querySelectorAll("pre code.lang-java").forEach((codeEl) => {
			const raw = codeEl.textContent.replace(/^\n/, "").replace(/\n\s*$/, "");
			codeEl.innerHTML = highlightJava(raw);

			const wrap = codeEl.closest(".code-wrap");
			if (wrap) {
				const copyBtn = wrap.querySelector(".code-copy");
				if (copyBtn) {
					copyBtn.addEventListener("click", () => {
						navigator.clipboard?.writeText(raw).then(() => {
							const prev = copyBtn.textContent;
							copyBtn.textContent = "Copiado";
							setTimeout(() => (copyBtn.textContent = prev), 1400);
						});
					});
				}
			}
		});
	}

	/* ---------- Overview Modal ---------- */
	let overviewModal = null;
	let overviewGrid = null;

	function buildOverview() {
		overviewModal = document.createElement("div");
		overviewModal.className = "overview-modal";
		overviewModal.innerHTML = `
      <div class="overview-panel" role="dialog" aria-label="Índice de diapositivas">
        <div class="overview-head">
          <h3>Índice de diapositivas (${slides.length})</h3>
          <button class="nav-btn" id="ov-close">Cerrar (Esc)</button>
        </div>
        <div class="overview-grid" id="ov-grid"></div>
      </div>
    `;
		document.body.appendChild(overviewModal);
		overviewGrid = overviewModal.querySelector("#ov-grid");

		slides.forEach((slide, idx) => {
			const titleEl = slide.querySelector("h1, h2");
			const title = titleEl
				? titleEl.textContent.trim()
				: `Diapositiva ${idx + 1}`;
			const sec = slide.dataset.section || "";
			const item = document.createElement("button");
			item.className = "overview-item";
			item.dataset.idx = idx;
			item.innerHTML = `
        <div class="ov-num">${String(idx + 1).padStart(2, "0")}${sec ? " · " + sec : ""}</div>
        <div class="ov-title">${escapeHtml(title)}</div>
      `;
			item.addEventListener("click", () => {
				goTo(idx);
				closeOverview();
			});
			overviewGrid.appendChild(item);
		});

		overviewModal
			.querySelector("#ov-close")
			.addEventListener("click", closeOverview);
		overviewModal.addEventListener("click", (e) => {
			if (e.target === overviewModal) closeOverview();
		});
	}

	function openOverview() {
		if (!overviewModal) buildOverview();
		overviewGrid.querySelectorAll(".overview-item").forEach((el, idx) => {
			el.classList.toggle("current", idx === current);
		});
		overviewModal.classList.add("open");
	}

	function closeOverview() {
		if (overviewModal) overviewModal.classList.remove("open");
	}

	function isOverviewOpen() {
		return overviewModal && overviewModal.classList.contains("open");
	}

	/* ---------- Navigation ---------- */
	function goTo(index, updateHash = true) {
		const clamped = Math.max(0, Math.min(slides.length - 1, index));
		slides[current].classList.remove("active");
		current = clamped;
		slides[current].classList.add("active");

		const pct = slides.length > 1 ? (current / (slides.length - 1)) * 100 : 100;
		if (progressFill) progressFill.style.width = `${pct}%`;
		if (counterEl) counterEl.textContent = `${current + 1} / ${slides.length}`;
		if (sectionLabelEl)
			sectionLabelEl.textContent = slides[current].dataset.section || "";
		if (btnPrev) btnPrev.disabled = current === 0;
		if (btnNext) btnNext.disabled = current === slides.length - 1;

		if (updateHash) {
			history.replaceState(null, "", `#slide-${current + 1}`);
		}
	}

	function next() {
		goTo(current + 1);
	}
	function prev() {
		goTo(current - 1);
	}

	function toggleFullscreen() {
		if (!document.fullscreenElement) {
			document.documentElement.requestFullscreen?.();
		} else {
			document.exitFullscreen?.();
		}
	}

	/* ---------- Events ---------- */
	btnPrev?.addEventListener("click", prev);
	btnNext?.addEventListener("click", next);
	btnOverview?.addEventListener("click", () =>
		isOverviewOpen() ? closeOverview() : openOverview(),
	);
	btnFullscreen?.addEventListener("click", toggleFullscreen);

	document.addEventListener("keydown", (e) => {
		if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

		if (isOverviewOpen()) {
			if (e.key === "Escape" || e.key.toLowerCase() === "g") {
				e.preventDefault();
				closeOverview();
			}
			return;
		}

		switch (e.key) {
			case "ArrowRight":
			case "PageDown":
			case " ":
				e.preventDefault();
				next();
				break;
			case "ArrowLeft":
			case "PageUp":
				e.preventDefault();
				prev();
				break;
			case "Home":
				e.preventDefault();
				goTo(0);
				break;
			case "End":
				e.preventDefault();
				goTo(slides.length - 1);
				break;
			case "g":
			case "G":
			case "o":
			case "O":
				e.preventDefault();
				openOverview();
				break;
			case "f":
			case "F":
				e.preventDefault();
				toggleFullscreen();
				break;
			case "t":
			case "T":
				e.preventDefault();
				toggleTheater();
				break;
		}
	});

	// Touch swipe support
	let touchStartX = null;
	document.addEventListener(
		"touchstart",
		(e) => {
			touchStartX = e.changedTouches[0].screenX;
		},
		{ passive: true },
	);

	document.addEventListener(
		"touchend",
		(e) => {
			if (touchStartX === null) return;
			const dx = e.changedTouches[0].screenX - touchStartX;
			touchStartX = null;
			if (Math.abs(dx) > 50) {
				if (dx < 0) next();
				else prev();
			}
		},
		{ passive: true },
	);

	/* ---------- Init ---------- */
	initCodeBlocks();
	const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
	const initialIndex = hashMatch ? parseInt(hashMatch[1], 10) - 1 : 0;
	goTo(initialIndex, false);
})();
