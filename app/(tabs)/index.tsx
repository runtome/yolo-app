import ImagePicker from '@/components/takeimage/ImagePicker';
import OutlineButton from '@/components/ui/OutlineButton';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

// import { predictWithYOLO } from '@/utils/yolo';
import onnxInferance from '@/utils/onnxInferance';

interface Detection {
  label: string;
  confidence: number;
}

export default function HomeScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [results, setResults] = useState<Detection[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  function takeImageHandeler(imageUri: string) {
    setSelectedImage(imageUri);
    setResults([]);
  }

  async function analyzeHandler() {
    if (!selectedImage) return;

    setIsAnalyzing(true);

    // 🔥 YOLO prediction (local)
    // const detections = await predictWithYOLO(selectedImage);
    onnxInferance();

    // setResults(detections);


    console.log("Analyzing image...Finished.");



    setIsAnalyzing(false);
  }

  return (
    <ScrollView style={styles.ousideContriner}>
      <View style={styles.container}>
        <Text style={styles.headertext}>Object Detection</Text>

        <ImagePicker onImageTaken={takeImageHandeler} />

        {selectedImage && (
          <OutlineButton icon="analytics" onPress={analyzeHandler}>
            {isAnalyzing ? 'Analyzing...' : 'Analyze'}
          </OutlineButton>
        )}

        {results.length > 0 && (
          <View style={styles.resultBox}>
            <Text style={styles.resultTitle}>Detected Objects</Text>
            {results.map((item, index) => (
              <Text key={index}>
                • {item.label} ({item.confidence.toFixed(2)})
              </Text>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ousideContriner: { flex: 1 },
  container: {
    marginTop: 75,
    marginHorizontal: 20,
    alignItems: 'stretch',
  },
  headertext: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultBox: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#eee',
    borderRadius: 8,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});
