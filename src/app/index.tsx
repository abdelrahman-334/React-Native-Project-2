import StartGameScreen from "@/screens/StartGameScreen";
import { Text, View, StyleSheet, ImageBackground } from "react-native";
import { LinearGradient } from "expo-linear-gradient"
import { useState } from "react";
import GameScreen from "@/screens/GameScreen";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../constants/colors";
import { Color } from "expo-router";
import GameOverScreen from "@/screens/GameOverScreen";

export default function Index() {
  const [userNumber, setUserNumber] = useState<number | undefined>();
  function pickedNumberHandler(pickedNumber: number) {
    setGameOver(false);
    setUserNumber(pickedNumber);
  }

  const [isGameOver, setGameOver] = useState(true);
  
  const gameOverHandler = () => {
    setGameOver(true);
  }
  let screen = <StartGameScreen onConfirmNumber={pickedNumberHandler} />;
  
  if(userNumber){
    screen = <GameScreen userNumber={userNumber} gameOverHandler={gameOverHandler}/>
  }
  if(isGameOver && userNumber){
    screen = <GameOverScreen />
  }
  return (
    <SafeAreaProvider>
      <LinearGradient style={styles.rootScreen} colors={[Colors.primary800, Colors.accent500]}>
        <ImageBackground source={require("../../assets/images/background.png")} resizeMode="cover" style={styles.rootScreen} imageStyle={styles.backgroundImage} >
        <SafeAreaView style={styles.rootScreen}>
          {screen}
        </SafeAreaView>
        </ImageBackground>
      </LinearGradient>
    </SafeAreaProvider>

  );
}


const styles = StyleSheet.create({
  rootScreen: {
    flex: 1
  },
  backgroundImage: {
    opacity: 0.15
  }
})
