import { ReactNode } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../../../constants/colors";
interface props{
      children: ReactNode;
}
export default function Title({children} : props) {
    console.log("text",children)
  return (
    <Text style={styles.title}>
        {children}
    </Text>
  )
}


const styles = StyleSheet.create({
    title: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    borderWidth: 2,
    borderColor: 'white',
    padding: 12
    }
})