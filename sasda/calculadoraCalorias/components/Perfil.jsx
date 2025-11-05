import { Pressable, StyleSheet, Text, View, } from "react-native";
import Alimentacao from "./Alimentacao";
import Dados from "./Dados";
import Progresso from "./Progresso";

export default function Diario() {
    return(
        <View>
            <View>
                <Dados></Dados>
            </View>
            <View>
                <Progresso></Progresso>
            </View>
            <View>
                <Objetivos>
                    
                </Objetivos>
            </View>
        </View>
    )
}