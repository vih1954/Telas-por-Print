import { Pressable, StyleSheet, Text, View, } from "react-native";
import Alimentacao from "./Alimentacao";
import Agua from "./Agua";

export default function Diario() {
    return(
        <View>
            <View>
                <Text>sex.</Text>
            </View>
            <View>
                <Alimentacao>
                </Alimentacao>
            </View>
            <View>
                <Agua></Agua>
            </View>
        </View>
    )
}