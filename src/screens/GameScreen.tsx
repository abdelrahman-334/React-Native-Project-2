import { Text, View, StyleSheet, Alert } from "react-native";
import Title from '../components/SharedComponents/Title';
import { Colors } from "../../constants/colors";
import { useEffect, useState } from "react";
import NumberContainer from "@/components/GameScreen/NumberContainer";
import PrimaryButton from "@/components/SharedComponents/PrimaryButton";

interface props {
    userNumber: number,
    gameOverHandler : () => void
}

let minBoundary =1;
let maxBoundary = 100;

export default function GameScreen({userNumber, gameOverHandler} : props) {
    const generateRandomBetween = (min : number,max : number, exclude : number) => {
        const rndNum = Math.floor(Math.random() * (max - min) + min);
        if(rndNum === exclude && min != max){
            return generateRandomBetween(min,max,exclude);
        }
        return rndNum;
    }

    function nextGuessHandler(direction: 'lower' | 'higher'){
         if( (direction =="lower" &&currentGuess < userNumber)  || (direction == 'higher' && currentGuess > userNumber)) {
                Alert.alert("Don't Lie", "You Know that's wrong", [{text:"Try Again",style: "cancel"}]);
                return;
            }
        
        if(direction == 'lower'){
           
            maxBoundary = currentGuess;
        }

         if(direction == 'higher'){
            minBoundary = currentGuess + 1;
        }
        setCurrentGuess(generateRandomBetween(minBoundary,maxBoundary,currentGuess));
    
    }

    const initialGuess = generateRandomBetween(1,100, userNumber);
    const [currentGuess, setCurrentGuess] = useState(initialGuess);
    useEffect(() => {
        if(currentGuess == userNumber){
            gameOverHandler();
        }
    },[currentGuess, gameOverHandler, userNumber])
  return (
    <View style={styles.screen}>
        <Title>
            Opponent's guess 
        </Title>
        <NumberContainer>
            {currentGuess}
        </NumberContainer>
        <View>
            <PrimaryButton onPress={() => nextGuessHandler('higher')}>+</PrimaryButton>
            <PrimaryButton onPress={() => nextGuessHandler('lower')}>-</PrimaryButton>
        </View>
        <View>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    titleText:{
        textAlign: "center",
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.accent500,
        borderWidth: 2,
        borderColor: Colors.accent500,
        padding: 12

    },
    screen:{
        padding: 12
    }
})