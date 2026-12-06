let world;

let leftEye;
let leftIris;
let leftPupil;
let rightEye;
let rightIris;
let rightPupil;

function setup() {
	noCanvas();
	world = new World('VRScene');
	world.setBackground(0, 0, 0);

	// left eye
	leftEye = new Sphere({
		x: -4, y: 6, z: -12,
		radius: 3, segmentsWidth: 64, segmentsHeight: 64,
		red: 255, green: 255, blue: 255
	});
	world.add(leftEye);

	leftIris = new Circle({
		x: -3.1, y: 5.01, z: -9.3,
		radius: 1, rotationX: 19, rotationY: 18,
		red: 186, green: 155, blue: 55
	});
	world.add(leftIris);

	leftPupil = new Circle({
		x: -3.09, y: 5, z: -9.28,
		radius: 0.45,rotationX: 19, rotationY: 18,
		red: 0, green: 0, blue: 0
	});
	world.add(leftPupil);

	// right eye
	rightEye = new Sphere({
		x: 4,
		y: 6,
		z: -12,
		radius: 3,
		segmentsWidth: 64,
		segmentsHeight: 64,
		red: 255,
		green: 255,
		blue: 255
	});
	world.add(rightEye);

	rightIris = new Circle({
		x: 3.1, y: 5.01, z: -9.3,
		radius: 1, rotationX: 19, rotationY: -18,
		red: 186, green: 155, blue: 55
	});
	world.add(rightIris);

	rightPupil = new Circle({
		x: 3.09, y: 5, z: -9.28,
		radius: 0.45, rotationX: 19, rotationY: -18,
		red: 0, green: 0, blue: 0
	});
	world.add(rightPupil);

	var text = new Text({
		text: 'Made you look! One last time! Muahaha! ',
		red: 230, green: 230, blue: 200,
		side: 'double',
		x: 0, y: 1.3, z: 0,
		scaleX: 5, scaleY: 5, scaleZ: 5
	});
	world.add(text);

	// create a plane to serve as our "ground"
	var g = new Plane({x:0, y:0, z:0, width:100, height:100, red:255, green:202, blue:6, rotationX:-90, metalness:0.25});

	// add the plane to our world
	world.add(g);
}
