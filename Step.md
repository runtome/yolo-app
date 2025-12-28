Great — I’ll walk you **step-by-step from `npx create-expo-app@latest` → Dev Client / Bare**, **without skipping anything**, and tailored for **ONNX / TFLite (YOLO)** projects.

I’ll show **both paths**, then tell you **which one you should pick**.

---

# 🚀 STEP 0 — Create Expo App (START HERE)

```bash
npx create-expo-app@latest yolo-app
cd yolo-app
```

Choose:

```
✔ Blank (TypeScript)
```

Run once to verify:

```bash
npx expo start
```

Stop it (Ctrl + C).

---

# 🟦 PATH A (RECOMMENDED): Expo Dev Client (Best balance)

> ✅ Keeps Expo features
> ✅ Supports native ML (ONNX / TFLite)
> ✅ Easy APK builds

---

## 🟦 A1️⃣ Install Dev Client

```bash
expo install expo-dev-client
```

---

## 🟦 A2️⃣ Add ML dependency (example)

### For ONNX

```bash
npm install onnxruntime-react-native
```

### OR for TFLite (better on Android)

```bash
npm install react-native-fast-tflite
```

---

## 🟦 A3️⃣ Prebuild native projects

This generates `/android` & `/ios`.

```bash
npx expo prebuild
```

✔ This is where Expo becomes **“almost bare”**

---

## 🟦 A4️⃣ Run on Android (first native build)

```bash
npx expo run:android
```

📌 This:

* Compiles native code
* Installs Dev Client APK on device/emulator

---

## 🟦 A5️⃣ Start Metro (Dev Client mode)

```bash
npx expo start --dev-client
```

Open the app **from phone/emulator**, NOT Expo Go.

---

### ✅ You now have:

* Expo Dev Client
* Native ML support
* Hot reload
* Easy APK builds

🎯 **This is the recommended workflow for YOLO**

---

# 🟥 PATH B: Bare Workflow (Full control)

> Use only if you want **pure React Native**

---

## 🟥 B1️⃣ Create Expo App

Same as step 0.

---

## 🟥 B2️⃣ Eject to Bare

```bash
npx expo prebuild
```

or explicitly:

```bash
npx expo eject
```

Choose:

```
Bare workflow
```

---

## 🟥 B3️⃣ Run like React Native

```bash
cd android
./gradlew assembleDebug
```

or:

```bash
npx expo run:android
```

---

### ✅ Bare = normal RN project

* No Expo Go
* No Expo APIs unless installed
* Maximum control

---

# 🧠 WHICH SHOULD YOU CHOOSE?

### ✅ Choose **Expo Dev Client** if:

✔ You want YOLO / ML
✔ You like Expo APIs
✔ You want fast dev
✔ You want easy APK

### ❌ Choose Bare only if:

* You need custom native code
* Expo APIs are not needed

👉 **90% of ML apps should use Dev Client**

---

# 📦 BUILD APK (Both workflows)

## Recommended (Cloud build)

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

APK ready 🔥

---

# 🧪 VERIFY ML IS WORKING

Add this test:

```ts
import * as ort from 'onnxruntime-react-native';
console.log('ONNX loaded:', ort);
```

No crash = native linked correctly ✅

---

# 📁 FINAL PROJECT STRUCTURE

```
yolo-app/
├─ app/
│  └─ (tabs)/index.tsx
├─ assets/models/yolo11n.onnx
├─ utils/yolo.ts
├─ android/
├─ ios/
└─ eas.json
```

---

# ⚠️ COMMON MISTAKES (Avoid These)

❌ Using Expo Go
❌ Forgetting `expo prebuild`
❌ Not rebuilding after installing native libs
❌ Expecting hot reload to link native code

---

# 🚀 NEXT STEPS (I can do these for you)

1. ✅ **TFLite YOLO example (recommended)**
2. 🎯 **Draw bounding boxes correctly**
3. ⚡ **Optimize inference speed**
4. 📦 **Reduce APK size**
5. 🌐 **YOLO backend fallback**

Just tell me what you want next 👍
