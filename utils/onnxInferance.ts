import { Asset } from 'expo-asset';
import { InferenceSession } from 'onnxruntime-react-native';

export default async function onnxInferance() {
  const asset = Asset.fromModule(
    require('../assets/models/yolo11n.onnx')
  );

  await asset.downloadAsync();

  const session = await InferenceSession.create(asset.localUri!);

  console.log('ONNX session loaded');
}
