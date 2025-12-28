// import { Asset } from 'expo-asset';
// import { InferenceSession } from 'onnxruntime-react-native';

// export default async function onnxInferance() {
//   const asset = Asset.fromModule(
//     require('./yolo11n.onnx')
//   );

//   await asset.downloadAsync();

//   const session = await InferenceSession.create(asset.localUri!);

//   console.log('ONNX session loaded');
// }

import { Alert } from 'react-native';

import { Asset } from 'expo-asset';
import * as ort from 'onnxruntime-react-native';

let myModel: ort.InferenceSession;

export default async function onnxInferance() {
  try {
    // Note: `.onnx` model files can be viewed in Netron (https://github.com/lutzroeder/netron) to see
    // model inputs/outputs detail and data types, shapes of those, etc.
    const assets = await Asset.loadAsync(require('../assets/models/yolo11n.onnx'));
    const modelUri = assets[0].localUri;
    if (!modelUri) {
      Alert.alert('failed to get model URI', `${assets[0]}`);
    } else {
      // load model from model url path
      myModel = await ort.InferenceSession.create(modelUri);
      Alert.alert(
        'model loaded successfully',
        `input names: ${myModel.inputNames}, output names: ${myModel.outputNames}`);

      // loading model from bytes
      // const base64Str = await RNFS.readFile(modelUri, 'base64');
      // const uint8Array = base64.toByteArray(base64Str);
      // myModel = await ort.InferenceSession.create(uint8Array);
    }
  } catch (e) {
    Alert.alert('failed to load model', `${e}`);
    throw e;
  }
}

