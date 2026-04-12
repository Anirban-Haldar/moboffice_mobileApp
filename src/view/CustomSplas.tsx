// import { LinearGradient } from "expo-linear-gradient";
// import React, { useEffect, useRef } from "react";
// import { Animated, Easing, StyleSheet, Text } from "react-native";

// const CustomSplash = () => {
//   const rotateAnim = useRef(new Animated.Value(0)).current;
//   const glowAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.loop(
//       Animated.timing(rotateAnim, {
//         toValue: 1,
//         duration: 3000,
//         easing: Easing.linear,
//         useNativeDriver: true,
//       })
//     ).start();

//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(glowAnim, { toValue: 1, duration: 1500, useNativeDriver: false }),
//         Animated.timing(glowAnim, { toValue: 0, duration: 1500, useNativeDriver: false }),
//       ])
//     ).start();
//   }, []);

//   const rotation = rotateAnim.interpolate({
//     inputRange: [0, 1],
//     outputRange: ["0deg", "360deg"],
//   });

//   const glowColor = glowAnim.interpolate({
//     inputRange: [0, 1],
//     outputRange: ["rgba(255,255,255,0.2)", "rgba(255,255,255,1)"]
//   });

//   return (
//     <LinearGradient
//       colors={["#00ffb2", "#52a28a", "#576a65"]}
//       style={styles.container}
//     >
//       <Animated.View
//         style={[
//           styles.box,
//           { borderColor: glowColor }
//         ]}
//       >
//         <Animated.Image
//           source={require("../../assets/images/icon.png")} // replace with your logo
//           style={[styles.logo, { transform: [{ rotate: rotation }] }]}
//         />

//         <Text style={styles.appName}>moboffice</Text>
//       </Animated.View>
//     </LinearGradient>
//   );
// };

// export default CustomSplash;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   box: {
//     flexDirection: "row",
//     paddingVertical: 25,
//     paddingHorizontal: 30,
//     borderRadius: 18,
//     borderWidth: 3,
//     backgroundColor: "rgba(255,255,255,0.1)",
//   },
//   logo: {
//     width: 60,
//     height: 60,
//     marginRight: 18,
//   },
//   appName: {
//     fontSize: 32,
//     fontWeight: "bold",
//     color: "#fff",
//   },
// });

// import { LinearGradient } from "expo-linear-gradient";
// import React, { useEffect, useRef } from "react";
// import { Animated, Dimensions, Easing, StyleSheet, Text } from "react-native";

// const { width, height } = Dimensions.get("window");

// const CustomSplash = () => {
//   const rotateAnim = useRef(new Animated.Value(0)).current;
//   const glowAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.loop(
//       Animated.timing(rotateAnim, {
//         toValue: 1,
//         duration: 3500,
//         easing: Easing.linear,
//         useNativeDriver: true,
//       })
//     ).start();

//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(glowAnim, {
//           toValue: 1,
//           duration: 1200,
//           useNativeDriver: false,
//         }),
//         Animated.timing(glowAnim, {
//           toValue: 0,
//           duration: 1200,
//           useNativeDriver: false,
//         }),
//       ])
//     ).start();
//   }, []);

//   const rotation = rotateAnim.interpolate({
//     inputRange: [0, 1],
//     outputRange: ["0deg", "360deg"],
//   });

//   const glowColor = glowAnim.interpolate({
//     inputRange: [0, 1],
//     outputRange: ["rgba(255,255,255,0.3)", "rgba(255,255,255,1)"],
//   });

//   return (
//     <LinearGradient
//       colors={["#00ffb2", "#52a28a", "#576a65"]}
//       style={styles.container}
//     >
//       <Animated.View
//         style={[
//           styles.box,
//           { borderColor: glowColor }
//         ]}
//       >
//         <Animated.Image
//           source={require("../../assets/images/icon.png")}
//           style={[
//             styles.logo,
//             { transform: [{ rotate: rotation }] }
//           ]}
//         />

//         <Text style={styles.appName}>moboffice</Text>
//       </Animated.View>
//     </LinearGradient>
//   );
// };

// export default CustomSplash;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   box: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: height * 0.03,
//     paddingHorizontal: width * 0.07,
//     borderRadius: width * 0.05,
//     borderWidth: width * 0.007,
//     backgroundColor: "rgba(255,255,255,0.08)",
//   },
//   logo: {
//     width: width * 0.16,
//     height: width * 0.16,
//     marginRight: width * 0.04,
//   },
//   appName: {
//     fontSize: width * 0.09,
//     fontWeight: "900",
//     color: "#fff",
//     letterSpacing: 1.4,
//   },
// });

import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
type RootStackParamList = {
  Home: undefined;
  CustomSplash: undefined;
};

type CustomSplashNavigationProp = StackNavigationProp<
  RootStackParamList,
  "CustomSplash"
>;

const { width, height } = Dimensions.get("window");

const CustomSplash = () => {
  const navigation = useNavigation<CustomSplashNavigationProp>();

  const rotateAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  const progressAnim = useRef(new Animated.Value(0)).current;
  const [progress, setProgress] = useState(0);

  const router = useRouter();

  useEffect(() => {
    // 🔄 ROTATION animation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3500,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();

    // 💡 BORDER GLOW animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: false,
        }),
      ]),
    ).start();

    // 📊 PROGRESS BAR animation
    Animated.timing(progressAnim, {
      toValue: 100,
      duration: 4000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start(() => {
      navigation.replace("Home"); // Navigate to home
    });

    // Listener to update visual percentage
    progressAnim.addListener(({ value }) => {
      setProgress(Math.floor(value));
    });
  }, []);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const glowColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["rgba(255,255,255,0.3)", "rgba(255,255,255,1)"],
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: [0, width * 0.6], // dynamic responsive fill
  });

  //   await SplashScreen.hideAsync();
  // router.replace("Home");

  return (
    <LinearGradient
      colors={["#00ffb2", "#52a28a", "#576a65"]}
      style={styles.container}
    >
      <Animated.View style={[styles.box, { borderColor: glowColor }]}>
        <Animated.Image
          source={require("../../assets/images/icon.png")}
          style={[styles.logo, { transform: [{ rotate: rotation }] }]}
        />

        <Text style={styles.appName}>moboffice</Text>
      </Animated.View>

      {/* 📊 PROGRESS BAR SECTION */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <Animated.View
            style={[styles.progressFill, { width: progressWidth }]}
          />
        </View>
        <Text style={styles.progressText}>{progress}%</Text>
      </View>

      {/* <View
        style={{
          // flex: 1,
          // justifyContent: "flex-end",
          flexDirection: "row",
          justifyContent: "center",
          marginBottom: 0,
          marginTop: height * 0.2,
          alignItems: "center",
          width: "100%",
          height: 40,
          // borderWidth: 2,
          // borderColor: "#fff",
        }}
      >
        <Text style={[styles.footerText, { marginTop: 15 }]}>Presented by</Text>
        <Text
          style={[
            styles.footerText,
            {
              marginTop: 15,
              marginLeft: 5,
              fontWeight: 900,
              fontSize: 12,
            },
          ]}
        >
          INDISOL
        </Text>
        <Image
          source={require("../../assets/images/indisol.jpg")}
          style={styles.parentLogo}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <Text style={[styles.footerText, { marginTop: 10 }]}>V 1.25.0</Text>
      </View>
       */}

      <View style={styles.footerContainer}>
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Presented by</Text>
          <Text style={[styles.footerText, styles.companyText]}>INDISOL</Text>
          <Image
            source={require("../../assets/images/indisol.jpg")}
            style={styles.parentLogo}
          />
        </View>

        <Text style={styles.versionText}>V 1.25.0</Text>
      </View>
    </LinearGradient>
  );
};

export default CustomSplash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: height * 0.03,
    paddingHorizontal: width * 0.07,
    borderRadius: width * 0.05,
    borderWidth: width * 0.007,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  logo: {
    width: width * 0.16,
    height: width * 0.16,
    marginRight: width * 0.04,
  },
  appName: {
    fontSize: width * 0.09,
    fontWeight: "900",
    color: "#fff",
    letterSpacing: 1.4,
  },

  // Progress Bar Styles
  progressContainer: {
    marginTop: height * 0.05,
    alignItems: "center",
  },
  progressBackground: {
    width: width * 0.6,
    height: height * 0.015,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
  },
  progressText: {
    marginTop: height * 0.01,
    fontSize: width * 0.045,
    color: "#fff",
    fontWeight: "600",
  },

  footerContainer: {
    position: "absolute",
    bottom: 30, // distance from bottom
    width: "100%",
    alignItems: "center",
  },

  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: {
    fontSize: 10,
    color: "#fff",
    fontWeight: 700,
  },
  parentLogo: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    justifyContent: "center",
    alignSelf: "center",
    marginLeft: 10,
    // marginTop: 15,
  },

  companyText: {
    marginLeft: 5,
    fontWeight: "900",
    fontSize: 12,
  },

  versionText: {
    marginTop: 5,
    fontSize: 10,
    color: "#fff",
    fontWeight: "700",
  },
});
