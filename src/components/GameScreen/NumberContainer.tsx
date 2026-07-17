import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../../constants/colors";

interface props{
    children: ReactNode
}

export default function NumberContainer({children}: props) {
  return (
    <View style={styles.container}>
        <Text style={styles.numberText}>
            {children}
        </Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        borderWidth: 4,
        borderColor: Colors.accent500,
        padding: 24,
        margin: 24,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },
    numberText :{
        fontSize: 36,
        color: Colors.accent500,
        fontWeight: 'bold'
    }
})
