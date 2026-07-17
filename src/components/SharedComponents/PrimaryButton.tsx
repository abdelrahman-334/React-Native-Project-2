import { View, Text, Pressable, StyleSheet } from "react-native";
import { Colors } from "../../../constants/colors";

interface props{
    children: String,
    onPress : () => void
}


const pressHandler = () => {
    console.log("pressed");
}

export default function PrimaryButton({children, onPress} : props) {
  return (
        <View style={styles.buttonOuterContainer}>
            <Pressable style={({pressed}) => pressed ? [styles.ButtonInnerContainer, styles.pressed] : styles.ButtonInnerContainer  } android_ripple={{color: Colors.primary800}} onPress={onPress}>
                <Text style={styles.buttonText}>
                    {children}
                </Text>
            </Pressable>
        </View>
  )
}


const styles = StyleSheet.create({
    buttonOuterContainer:{
        borderRadius: 28,
        margin: 4,
        overflow: "hidden",

    },
    ButtonInnerContainer:{
        backgroundColor: Colors.accent500,
        paddingVertical: 8,
        paddingHorizontal: 16,
        elevation: 2,
    },
    buttonText:{
        color:"white",
        textAlign: "center"
    },
    pressed:{
        opacity: 0.75,

    }
});