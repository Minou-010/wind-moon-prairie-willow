import { i as __toESM } from "../_runtime.mjs";
import { a as HemisphereLight, c as PlaneGeometry, d as Vector3, i as PMREMGenerator, l as Scene, m as require_react, n as useFrame, o as Mesh, p as require_jsx_runtime, r as useThree, s as MeshBasicMaterial, t as Canvas, u as SphereGeometry } from "../_libs/@react-three/fiber+[...].mjs";
import { n as eras } from "./routes-CDALDv4c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stage-DGqQx44o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SPACING = 5.2;
var INK = "#171c22";
var BONE = "#e7dfd2";
var COPPER = "#c56a32";
var WOOD = "#6a4632";
var RUBBER = "#141210";
function Box({ args, position, color, metalness = .48, roughness = .36, emissive, emissiveIntensity = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position,
		castShadow: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color,
			metalness,
			roughness,
			emissive: emissive ?? "#000000",
			emissiveIntensity
		})]
	});
}
function Wheel({ position, radius = .32, width = .12 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position,
		rotation: [
			0,
			0,
			Math.PI / 2
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					radius,
					radius,
					width,
					22
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: RUBBER,
					roughness: .74,
					metalness: .12
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				radius * .52,
				radius * .52,
				width + .012,
				14
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: BONE,
				metalness: .72,
				roughness: .28
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				radius * .14,
				radius * .14,
				width + .028,
				10
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: COPPER,
				metalness: .82,
				roughness: .28
			})] })
		]
	});
}
function AeroWheel({ position, radius = .3 }) {
	const width = .16;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position,
		rotation: [
			0,
			0,
			Math.PI / 2
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				radius,
				radius,
				width,
				24
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: RUBBER,
				roughness: .62,
				metalness: .2
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
			radius * .84,
			radius * .84,
			width * .42,
			24
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color: BONE,
			metalness: .7,
			roughness: .22
		})] })]
	});
}
function GlassBox({ args, position }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
			color: "#d5e6ee",
			roughness: .05,
			metalness: 0,
			transmission: .9,
			thickness: .4,
			ior: 1.45,
			transparent: true
		})]
	});
}
function Steam({ motion }) {
	const group = (0, import_react.useRef)(null);
	const geo = (0, import_react.useMemo)(() => new SphereGeometry(.055, 10, 10), []);
	const mats = (0, import_react.useMemo)(() => Array.from({ length: 9 }, () => new MeshBasicMaterial({
		color: "#f3ece1",
		transparent: true,
		opacity: .35,
		depthWrite: false
	})), []);
	(0, import_react.useEffect)(() => () => {
		geo.dispose();
		mats.forEach((material) => material.dispose());
	}, [geo, mats]);
	useFrame(({ clock }) => {
		const t = clock.elapsedTime;
		group.current?.children.forEach((child, i) => {
			const phase = motion ? (t * .2 + i / 9) % 1 : .25 + i % 3 * .15;
			child.position.set(Math.sin(i + t * .35) * .07 * phase, phase * 1.05, Math.cos(i) * .04);
			child.scale.setScalar(.7 + phase * 1.5);
			mats[i].opacity = (1 - phase) * .42;
		});
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		ref: group,
		position: [
			0,
			1.72,
			.78
		],
		children: mats.map((material, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
			geometry: geo,
			material
		}, i))
	});
}
function Fardier({ motion }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				-.74,
				.58,
				-.42
			],
			radius: .58,
			width: .14
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				.74,
				.58,
				-.42
			],
			radius: .58,
			width: .14
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				0,
				.3,
				1.12
			],
			radius: .3,
			width: .1
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.58,
				-.42
			],
			rotation: [
				0,
				0,
				Math.PI / 2
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.045,
				.045,
				1.35,
				10
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: WOOD,
				roughness: .8,
				metalness: .05
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.16,
				.1,
				1.85
			],
			position: [
				-.42,
				.42,
				.25
			],
			color: WOOD,
			metalness: .08,
			roughness: .78
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.16,
				.1,
				1.85
			],
			position: [
				.42,
				.42,
				.25
			],
			color: WOOD,
			metalness: .08,
			roughness: .78
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.05,
				.1,
				.16
			],
			position: [
				0,
				.42,
				-.42
			],
			color: WOOD,
			metalness: .08,
			roughness: .78
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.92,
				.48
			],
			rotation: [
				Math.PI / 2,
				0,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.32,
				.32,
				.92,
				24
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: COPPER,
				metalness: .86,
				roughness: .26
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.92,
				.96
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.32,
				20,
				16
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: COPPER,
				metalness: .86,
				roughness: .26
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.42,
				.78
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.07,
				.1,
				.55,
				12
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: INK,
				metalness: .4,
				roughness: .45
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.62,
				.28,
				.42
			],
			position: [
				0,
				.68,
				-.35
			],
			color: INK,
			metalness: .3,
			roughness: .55
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Steam, { motion })
	] });
}
function Benz() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				-.72,
				.46,
				-.32
			],
			radius: .46,
			width: .07
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				.72,
				.46,
				-.32
			],
			radius: .46,
			width: .07
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				0,
				.32,
				1.02
			],
			radius: .32,
			width: .06
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.08,
				.08,
				1.7
			],
			position: [
				-.55,
				.48,
				.22
			],
			color: INK,
			metalness: .55,
			roughness: .38
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.08,
				.08,
				1.7
			],
			position: [
				.55,
				.48,
				.22
			],
			color: INK,
			metalness: .55,
			roughness: .38
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.25,
				.08,
				.08
			],
			position: [
				0,
				.48,
				-.32
			],
			color: INK,
			metalness: .55,
			roughness: .38
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.72,
				.32,
				.5
			],
			position: [
				0,
				.74,
				-.08
			],
			color: BONE,
			metalness: .2,
			roughness: .58
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.36,
				.28,
				.4
			],
			position: [
				0,
				.52,
				-.68
			],
			color: COPPER,
			metalness: .74,
			roughness: .32
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.32,
				.48,
				-.68
			],
			rotation: [
				0,
				0,
				Math.PI / 2
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.18,
				.18,
				.05,
				16
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: INK,
				metalness: .6,
				roughness: .35
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.04,
				.28,
				.5
			],
			position: [
				0,
				.78,
				.72
			],
			color: WOOD,
			metalness: .1,
			roughness: .7
		})
	] });
}
function ModelT() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				-.64,
				.36,
				.82
			],
			radius: .36,
			width: .1
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				.64,
				.36,
				.82
			],
			radius: .36,
			width: .1
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				-.64,
				.36,
				-.78
			],
			radius: .36,
			width: .1
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				.64,
				.36,
				-.78
			],
			radius: .36,
			width: .1
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.2,
				.22,
				2.15
			],
			position: [
				0,
				.52,
				0
			],
			color: INK,
			metalness: .58,
			roughness: .3
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.08,
				.4,
				.95
			],
			position: [
				0,
				.82,
				-.12
			],
			color: INK,
			metalness: .5,
			roughness: .34
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.86,
				.28,
				.7
			],
			position: [
				0,
				.66,
				.78
			],
			color: INK,
			metalness: .5,
			roughness: .34
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.7,
				.46,
				.08
			],
			position: [
				0,
				.66,
				1.16
			],
			color: COPPER,
			metalness: .82,
			roughness: .24
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.16,
				.05,
				1.2
			],
			position: [
				0,
				1.08,
				-.08
			],
			color: INK,
			metalness: .4,
			roughness: .4
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.05,
				.28,
				.05
			],
			position: [
				-.5,
				.92,
				.32
			],
			color: INK
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.05,
				.28,
				.05
			],
			position: [
				.5,
				.92,
				.32
			],
			color: INK
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.05,
				.28,
				.05
			],
			position: [
				-.5,
				.92,
				-.48
			],
			color: INK
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.05,
				.28,
				.05
			],
			position: [
				.5,
				.92,
				-.48
			],
			color: INK
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				-.38,
				.62,
				1.22
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.06,
				12,
				12
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: BONE,
				emissive: BONE,
				emissiveIntensity: .35
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.38,
				.62,
				1.22
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.06,
				12,
				12
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: BONE,
				emissive: BONE,
				emissiveIntensity: .35
			})]
		})
	] });
}
function CitroenDS() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				-.62,
				.28,
				.78
			],
			radius: .28,
			width: .12
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				.62,
				.28,
				.78
			],
			radius: .28,
			width: .12
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				-.62,
				.28,
				-.82
			],
			radius: .28,
			width: .12
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				.62,
				.28,
				-.82
			],
			radius: .28,
			width: .12
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.32,
				.2,
				2.55
			],
			position: [
				0,
				.36,
				0
			],
			color: BONE,
			metalness: .55,
			roughness: .28
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.12,
				.14,
				.62
			],
			position: [
				0,
				.34,
				1.2
			],
			color: BONE,
			metalness: .55,
			roughness: .28
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.18,
				.1,
				.55
			],
			position: [
				0,
				.32,
				-1.15
			],
			color: BONE,
			metalness: .55,
			roughness: .28
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassBox, {
			args: [
				1.05,
				.28,
				1.12
			],
			position: [
				0,
				.58,
				-.05
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.12,
				.04,
				1.2
			],
			position: [
				0,
				.74,
				-.05
			],
			color: BONE,
			metalness: .5,
			roughness: .3
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.04,
				.22,
				.04
			],
			position: [
				-.52,
				.56,
				.42
			],
			color: INK
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.04,
				.22,
				.04
			],
			position: [
				.52,
				.56,
				.42
			],
			color: INK
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				-.42,
				.4,
				1.42
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.05,
				10,
				10
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#f6f1e8",
				emissive: "#f3ece1",
				emissiveIntensity: .5
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.42,
				.4,
				1.42
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.05,
				10,
				10
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#f6f1e8",
				emissive: "#f3ece1",
				emissiveIntensity: .5
			})]
		})
	] });
}
function ClasseS() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				-.64,
				.32,
				.8
			],
			radius: .32,
			width: .13
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				.64,
				.32,
				.8
			],
			radius: .32,
			width: .13
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				-.64,
				.32,
				-.85
			],
			radius: .32,
			width: .13
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {
			position: [
				.64,
				.32,
				-.85
			],
			radius: .32,
			width: .13
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.28,
				.28,
				1.05
			],
			position: [
				0,
				.5,
				.72
			],
			color: INK,
			metalness: .62,
			roughness: .28
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.22,
				.42,
				1.15
			],
			position: [
				0,
				.7,
				-.1
			],
			color: INK,
			metalness: .6,
			roughness: .3
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.24,
				.3,
				.72
			],
			position: [
				0,
				.52,
				-.95
			],
			color: INK,
			metalness: .62,
			roughness: .28
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassBox, {
			args: [
				1.08,
				.28,
				.95
			],
			position: [
				0,
				.74,
				-.08
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.3,
				.06,
				.08
			],
			position: [
				0,
				.36,
				1.26
			],
			color: BONE,
			metalness: .8,
			roughness: .22
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.26,
				.06,
				.08
			],
			position: [
				0,
				.36,
				-1.3
			],
			color: BONE,
			metalness: .8,
			roughness: .22
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				-.42,
				.48,
				1.22
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.16,
				.08,
				.04
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#f3ece1",
				emissive: "#f3ece1",
				emissiveIntensity: .4
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.42,
				.48,
				1.22
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.16,
				.08,
				.04
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#f3ece1",
				emissive: "#f3ece1",
				emissiveIntensity: .4
			})]
		})
	] });
}
function Roadster() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AeroWheel, { position: [
			-.66,
			.28,
			.82
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AeroWheel, { position: [
			.66,
			.28,
			.82
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AeroWheel, {
			position: [
				-.68,
				.3,
				-.78
			],
			radius: .32
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AeroWheel, {
			position: [
				.68,
				.3,
				-.78
			],
			radius: .32
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.38,
				.16,
				2.5
			],
			position: [
				0,
				.28,
				.02
			],
			color: BONE,
			metalness: .68,
			roughness: .2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.12,
				.1,
				.7
			],
			position: [
				0,
				.26,
				1.05
			],
			color: BONE,
			metalness: .68,
			roughness: .2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				1.2,
				.12,
				.55
			],
			position: [
				0,
				.32,
				-1.02
			],
			color: INK,
			metalness: .55,
			roughness: .32
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.92,
				.16,
				.62
			],
			position: [
				0,
				.42,
				-.02
			],
			color: BONE,
			metalness: .6,
			roughness: .22
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassBox, {
			args: [
				.78,
				.14,
				.55
			],
			position: [
				0,
				.5,
				.02
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.06,
				.035,
				2.15
			],
			position: [
				0,
				.38,
				0
			],
			color: COPPER,
			emissive: COPPER,
			emissiveIntensity: .85,
			metalness: .4,
			roughness: .32
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				-.38,
				.34,
				1.28
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.18,
				.045,
				.05
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#fff6ea",
				emissive: "#f3ece1",
				emissiveIntensity: .7
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.38,
				.34,
				1.28
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.18,
				.045,
				.05
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#fff6ea",
				emissive: "#f3ece1",
				emissiveIntensity: .7
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.04,
				.08,
				.22
			],
			position: [
				-.42,
				.16,
				-1.18
			],
			color: COPPER,
			metalness: .7,
			roughness: .3
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.04,
				.08,
				.22
			],
			position: [
				.42,
				.16,
				-1.18
			],
			color: COPPER,
			metalness: .7,
			roughness: .3
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
			args: [
				.04,
				.08,
				.22
			],
			position: [
				0,
				.16,
				-1.18
			],
			color: COPPER,
			metalness: .7,
			roughness: .3
		})
	] });
}
function Plinth({ active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.05,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				1.18,
				1.26,
				.1,
				48
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
				color: "#e6eef3",
				roughness: .06,
				metalness: 0,
				transmission: .78,
				thickness: .3,
				ior: 1.42,
				transparent: true,
				opacity: .92
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				0,
				.11,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusGeometry", { args: [
				1.22,
				.012,
				8,
				72
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: active ? COPPER : "#3a424c",
				emissive: active ? COPPER : "#000000",
				emissiveIntensity: active ? .75 : 0,
				roughness: .35,
				metalness: .5
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				0,
				.012,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [1.05, 32] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: "#000000",
				transparent: true,
				opacity: .38,
				depthWrite: false
			})]
		})
	] });
}
function Vehicle({ index, motion }) {
	if (index === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fardier, { motion });
	if (index === 1) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Benz, {});
	if (index === 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModelT, {});
	if (index === 3) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitroenDS, {});
	if (index === 4) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClasseS, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Roadster, {});
}
function Maquette({ index, active, motion, onSelect }) {
	const ref = (0, import_react.useRef)(null);
	useFrame(({ clock }, delta) => {
		const group = ref.current;
		if (!group) return;
		const damp = 1 - Math.exp(-4 * Math.min(delta, .05));
		const target = active ? 1 : .94;
		const scale = group.scale.x + (target - group.scale.x) * damp;
		group.scale.setScalar(scale);
		const y = active && motion ? Math.sin(clock.elapsedTime * .7 + index) * .018 : 0;
		group.position.y += (y - group.position.y) * damp;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			index * SPACING,
			0,
			0
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plinth, { active }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			ref,
			position: [
				0,
				.1,
				0
			],
			onClick: (event) => {
				event.stopPropagation();
				onSelect(index);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vehicle, {
				index,
				motion
			})
		})]
	});
}
function CameraRig({ focus, motion }) {
	const look = (0, import_react.useMemo)(() => new Vector3(), []);
	const desired = (0, import_react.useMemo)(() => new Vector3(), []);
	const goal = (0, import_react.useMemo)(() => new Vector3(), []);
	const extra = (0, import_react.useRef)(0);
	const drag = (0, import_react.useRef)(null);
	const { gl, camera } = useThree();
	(0, import_react.useEffect)(() => {
		const el = gl.domElement;
		const down = (event) => {
			if (event.button !== 0) return;
			drag.current = { x: event.clientX };
			el.style.cursor = "grabbing";
		};
		const move = (event) => {
			if (!drag.current) return;
			const dx = event.clientX - drag.current.x;
			drag.current.x = event.clientX;
			extra.current = Math.max(-.75, Math.min(.75, extra.current + dx * .005));
		};
		const up = () => {
			drag.current = null;
			el.style.cursor = "grab";
		};
		el.style.cursor = "grab";
		el.addEventListener("pointerdown", down);
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", up);
		return () => {
			el.removeEventListener("pointerdown", down);
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", up);
		};
	}, [gl]);
	useFrame(({ clock }, delta) => {
		const dt = Math.min(delta, .05);
		if (!drag.current) extra.current += (0 - extra.current) * (1 - Math.exp(-1.6 * dt));
		desired.set(focus * SPACING, .62, 0);
		const damp = 1 - Math.exp(-3.1 * dt);
		if (motion) look.lerp(desired, damp);
		else look.copy(desired);
		const swing = (motion ? Math.sin(clock.elapsedTime * .25) * .2 : .35) + extra.current;
		const dist = 5.6;
		goal.set(look.x + Math.sin(.58 + swing) * dist, motion ? 1.48 + Math.sin(clock.elapsedTime * .35) * .03 : 1.48, look.z + Math.cos(.58 + swing) * dist);
		if (motion) camera.position.lerp(goal, damp);
		else camera.position.copy(goal);
		camera.lookAt(look);
	});
	return null;
}
function StudioEnv() {
	const { gl, scene } = useThree();
	(0, import_react.useEffect)(() => {
		const pmrem = new PMREMGenerator(gl);
		const envScene = new Scene();
		envScene.add(new HemisphereLight("#f4efe6", "#8a5a3a", 1.5));
		const geo = new PlaneGeometry(8, 8);
		const mats = [
			new MeshBasicMaterial({ color: "#ffffff" }),
			new MeshBasicMaterial({ color: "#f0c7a4" }),
			new MeshBasicMaterial({ color: "#b7c9d4" })
		];
		for (const item of [
			{
				p: [
					0,
					4,
					-2
				],
				r: [
					-.7,
					0,
					0
				],
				m: 0
			},
			{
				p: [
					-4,
					2.2,
					2
				],
				r: [
					0,
					.8,
					0
				],
				m: 1
			},
			{
				p: [
					4,
					1.6,
					3
				],
				r: [
					0,
					-.6,
					0
				],
				m: 2
			}
		]) {
			const mesh = new Mesh(geo, mats[item.m]);
			mesh.position.set(item.p[0], item.p[1], item.p[2]);
			mesh.rotation.set(item.r[0], item.r[1], item.r[2]);
			envScene.add(mesh);
		}
		const target = pmrem.fromScene(envScene, .04);
		scene.environment = target.texture;
		return () => {
			scene.environment = null;
			target.texture.dispose();
			target.dispose();
			geo.dispose();
			mats.forEach((material) => material.dispose());
			pmrem.dispose();
		};
	}, [gl, scene]);
	return null;
}
function CarStage({ index, motion, onSelect }) {
	const mid = (eras.length - 1) * SPACING / 2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		dpr: [1, 1.6],
		shadows: true,
		camera: {
			position: [
				2.9,
				1.48,
				4.8
			],
			fov: 36,
			near: .1,
			far: 40
		},
		gl: {
			antialias: true,
			alpha: false,
			powerPreference: "high-performance"
		},
		onCreated: ({ gl }) => {
			gl.toneMapping = 4;
			gl.toneMappingExposure = 1.08;
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
				attach: "background",
				args: ["#0b0e12"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
				attach: "fog",
				args: [
					"#0b0e12",
					8.5,
					18
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioEnv, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .28 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				position: [
					5,
					8,
					4
				],
				intensity: 2.4,
				color: "#fff4e8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				position: [
					-5,
					3,
					-3
				],
				intensity: .55,
				color: "#9eb4c2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("spotLight", {
				position: [
					mid,
					6,
					2
				],
				angle: .6,
				penumbra: .8,
				intensity: 12,
				color: "#c56a32",
				distance: 18
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraRig, {
				focus: index,
				motion
			}),
			eras.map((era, eraIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maquette, {
				index: eraIndex,
				active: eraIndex === index,
				motion,
				onSelect
			}, era.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				position: [
					mid,
					0,
					0
				],
				receiveShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [18, 72] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#10151b",
					metalness: .82,
					roughness: .4
				})]
			})
		]
	});
}
//#endregion
export { CarStage };
