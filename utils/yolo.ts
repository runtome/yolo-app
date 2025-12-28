import * as ImageManipulator from 'expo-image-manipulator';
import * as ort from 'onnxruntime-react-native';

const INPUT_SIZE = 640;
const CONF_THRESHOLD = 0.4;
const IOU_THRESHOLD = 0.45;

const CLASSES = [
  'person','bicycle','car','motorcycle','airplane','bus','train','truck','boat',
  'traffic light','fire hydrant','stop sign','parking meter','bench','bird','cat',
  'dog','horse','sheep','cow','elephant','bear','zebra','giraffe','backpack','umbrella',
  'handbag','tie','suitcase','frisbee','skis','snowboard','sports ball','kite',
  'baseball bat','baseball glove','skateboard','surfboard','tennis racket','bottle',
  'wine glass','cup','fork','knife','spoon','bowl','banana','apple','sandwich','orange',
  'broccoli','carrot','hot dog','pizza','donut','cake','chair','couch','potted plant',
  'bed','dining table','toilet','tv','laptop','mouse','remote','keyboard','cell phone',
  'microwave','oven','toaster','sink','refrigerator','book','clock','vase','scissors',
  'teddy bear','hair drier','toothbrush'
];


function nonMaxSuppression(boxes: any[]) {
  boxes.sort((a, b) => b.confidence - a.confidence);
  const selected = [];

  while (boxes.length) {
    const current = boxes.shift();
    selected.push(current);

    boxes = boxes.filter(box => iou(current.box, box.box) < IOU_THRESHOLD);
  }

  return selected;
}

function iou(a: number[], b: number[]) {
  const [x1, y1, w1, h1] = a;
  const [x2, y2, w2, h2] = b;

  const ax1 = x1 - w1 / 2;
  const ay1 = y1 - h1 / 2;
  const ax2 = x1 + w1 / 2;
  const ay2 = y1 + h1 / 2;

  const bx1 = x2 - w2 / 2;
  const by1 = y2 - h2 / 2;
  const bx2 = x2 + w2 / 2;
  const by2 = y2 + h2 / 2;

  const interArea =
    Math.max(0, Math.min(ax2, bx2) - Math.max(ax1, bx1)) *
    Math.max(0, Math.min(ay2, by2) - Math.max(ay1, by1));

  const unionArea = w1 * h1 + w2 * h2 - interArea;
  return interArea / unionArea;
}


function postProcess(data: Float32Array) {
  const boxes: any[] = [];

  for (let i = 0; i < 8400; i++) {
    const offset = i * 85;
    const obj = data[offset + 4];

    if (obj < CONF_THRESHOLD) continue;

    let bestClass = 0;
    let bestScore = 0;

    for (let c = 0; c < 80; c++) {
      const score = data[offset + 5 + c] * obj;
      if (score > bestScore) {
        bestScore = score;
        bestClass = c;
      }
    }

    if (bestScore > CONF_THRESHOLD) {
      boxes.push({
        label: CLASSES[bestClass],
        confidence: bestScore,
        box: [
          data[offset],     // cx
          data[offset + 1], // cy
          data[offset + 2], // w
          data[offset + 3], // h
        ],
      });
    }
  }

  return nonMaxSuppression(boxes);
}


export async function predictWithYOLO(imageUri: string) {
  // 1️⃣ Resize image to 640x640
  const resized = await ImageManipulator.manipulateAsync(
    imageUri,
    [{ resize: { width: INPUT_SIZE, height: INPUT_SIZE } }],
    { format: ImageManipulator.SaveFormat.PNG }
  );

  // 2️⃣ Load pixels
  const response = await fetch(resized.uri);
  const blob = await response.blob();
  const buffer = await blob.arrayBuffer();
  const pixels = new Uint8Array(buffer);

  // 3️⃣ Convert to Float32 tensor
  const input = new Float32Array(3 * INPUT_SIZE * INPUT_SIZE);
  let p = 0;

  for (let i = 0; i < pixels.length; i += 4) {
    input[p++] = pixels[i] / 255;     // R
    input[p++] = pixels[i + 1] / 255; // G
    input[p++] = pixels[i + 2] / 255; // B
  }

  const tensor = new ort.Tensor('float32', input, [1, 3, INPUT_SIZE, INPUT_SIZE]);

  // 4️⃣ Run YOLO
  const session = await ort.InferenceSession.create(
    require('../assets/models/yolo11n.onnx')
  );

  const outputs = await session.run({ images: tensor });
  const output = outputs[Object.keys(outputs)[0]] as ort.Tensor;

  // 5️⃣ Post-process (NMS)
  return postProcess(output.data as Float32Array);
}
