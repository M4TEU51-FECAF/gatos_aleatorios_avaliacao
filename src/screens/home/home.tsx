import axios from 'axios';
import { Image, Text, TouchableOpacity, View } from 'react-native';


//CSS
import { useState } from 'react';
import { styles } from './style';

export const Home = () => {

    const [gato, setGato] = useState();

    const KEY_API = process.env.API_KEY
    
    const url = `https://api.thecatapi.com/v1/images/search?api_key=${KEY_API}`;

     const mostrarGato = async () => {
        await axios.get(url).then((resp) => {
            setGato(resp.data[0].url);
        })
    }

    return (
        <View style={styles.container}>

            <View style={styles.area_gato}>
                <Image source={{ uri: gato }} style={{ width: 350, height: 350}} />

                <TouchableOpacity
                    style={styles.botao_ver} 
                    onPress={mostrarGato}>        
                        <Text style={styles.botao_ver_texto}>Ver gatinho</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
} 