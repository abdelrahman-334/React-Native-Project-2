import PrimaryButton from "@/components/SharedComponents/PrimaryButton";
import { useState } from "react";
import { Text, TextInput, View, StyleSheet, TextInputChangeEvent, Alert } from 'react-native';
import { Colors } from "../../constants/colors";


interface props {
  onConfirmNumber: (pickedNumber : number) => void
}

export default function StartGameScreen({onConfirmNumber}: props) {


  const [enteredValue, setEnteredValue] = useState("");
  
  const inputHandler = (enteredText : string)  =>{
    
    setEnteredValue(enteredText);
  }

   const resetInputHandler = () =>{
    setEnteredValue('')
  }

  const confirmInputHandler = () => {
    const chosenNumber = parseInt(enteredValue);

    if(isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99){
      Alert.alert("Invalid Number!","Please enter a valid numebr that is between 1 and 99",[{text: "Okay", style:"destructive",onPress:resetInputHandler}]);
      return;
    }

    onConfirmNumber(chosenNumber);
  }

  return (
    <View style={styles.inputContainer}>
        <TextInput value={enteredValue} onChangeText={inputHandler} keyboardAppearance="default" maxLength={2} keyboardType="number-pad" autoCorrect={false} autoCapitalize="none" style={styles.numberInput} />
        <View style={styles.buttonsContainer}>
            <View style={styles.buttonContainer}>
                <PrimaryButton onPress={resetInputHandler}> Reset</PrimaryButton>
            </View>
            <View style={styles.buttonContainer}>
                <PrimaryButton onPress={confirmInputHandler}> Confirm</PrimaryButton>
            </View>
        </View>
    </View>
  )
}


const styles = StyleSheet.create({
      inputContainer: {
        marginTop: 100,
        padding: 24,
        backgroundColor: Colors.primary700,
        alignItems: "center",
        marginHorizontal: 24,
        borderRadius: 8,
        elevation: 4,
        gap: 24,
        shadowColor: "red",
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 6,
        shadowOpacity: 0.25,
      },
      numberInput: {
        height: 60,
        width : 60,
        fontSize: 32,
        borderBottomColor: Colors.accent500,
        borderBottomWidth: 2,
        color: Colors.accent500,
        marginVertical: 8,
        fontWeight: "bold",
        textAlign: "center"
      },
      buttonsContainer: {
        flexDirection: "row",
      },
      buttonContainer:{
        flex:1
      }
})
