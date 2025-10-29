import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, ImageBackground } from 'react-native';
import GlobalStyles from '../StylesGlobal/GlobalStyles';

const Home = ({ navigation }) => {
    const [players, setPlayers] = useState([""]);
    const [error, setError] = useState("");

    useEffect(() => {
        console.log("Navigation prop:", navigation);
    }, [navigation]);

    const MAX_PLAYERS = 10;

    const handleAdd = () => {
        if (players.length >= MAX_PLAYERS) {
            setError(`¡No puedes agregar más de ${MAX_PLAYERS} jugadores!`);
            return;
        }
        setPlayers([...players, ""]);
        setError(""); // Limpiar el error si se agrega exitosamente
    };
    const handleDelete = (index) => {
        const newPlayers = players.filter((_, i) => i !== index);
        setPlayers(newPlayers);
    }

    const handleChange = (text, index) => {
        // Verificar si el nombre ya existe en otro índice
        const isDuplicate = players.some((player, i) => 
            i !== index && 
            player.trim().toLowerCase() === text.trim().toLowerCase() && 
            text.trim() !== ""
        );

        if (isDuplicate) {
            setError("¡Ese nombre ya existe! Por favor elige otro.");
            return;
        }

        const newPlayers = [...players];
        newPlayers[index] = text;
        setPlayers(newPlayers);
        setError(""); // Limpiar el error si no hay duplicados
    };

    const handleStart = () => {
        
        if (players.every((p) => !p.trim())) {
            setError("Por favor ingresa al menos un nombre");
            return;
        }
        setError("");

        console.log("Jugadores añadidos:", players);

        try {
            navigation.navigate("GameType", { players });
        } catch (error) {
            console.error("Error al navegar:", error);
            setError("Error al navegar: " + error.message);
        }
    };

    return (
        <ImageBackground 
            source={require('../../assets/Fondo.png')}
            style={GlobalStyles.backgroundImage}
            resizeMode="cover"
        >
            <KeyboardAvoidingView 
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={GlobalStyles.container}
            >
                <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <View style={GlobalStyles.card}>
                <Text style={GlobalStyles.title}>Verdad o Reto</Text>
                <Text style={GlobalStyles.subtitle}>Ingresa los nombres de los jugadores:</Text>

                <View style={GlobalStyles.playerList}>
                    {players.map((player, index) => (
                        <View key={index} style={GlobalStyles.playerItem}>
                            <View style={GlobalStyles.playerNumber}>
                                <Text style={GlobalStyles.playerNumberText}>{index + 1}</Text>
                            </View>
                            <TextInput
                                style={[GlobalStyles.input, { flex: 1, marginBottom: 0 }]}
                                placeholder={`Jugador ${index + 1}`}
                                value={player}
                                onChangeText={(text) => handleChange(text, index)}
                                placeholderTextColor="#666"
                            />
                            {players.length > 1 && (
                                <TouchableOpacity
                                    onPress={() => handleDelete(index)}
                                    style={[GlobalStyles.button, GlobalStyles.buttonDanger, { padding: 8, marginVertical: 0, marginLeft: 8 }]}
                                >
                                    <Text style={GlobalStyles.buttonText}>✕</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    ))}
                </View>

                <TouchableOpacity
                    onPress={handleAdd}
                    style={[
                        GlobalStyles.button, 
                        GlobalStyles.buttonSecondary,
                        players.length >= MAX_PLAYERS ? { opacity: 0.5 } : {}
                    ]}
                    disabled={players.length >= MAX_PLAYERS}
                >
                    <Text style={[
                        GlobalStyles.buttonText,
                        players.length >= MAX_PLAYERS ? { opacity: 0.7 } : {}
                    ]}>
                        + Añadir jugador {players.length < MAX_PLAYERS ? 
                            `(${players.length}/${MAX_PLAYERS})` : 
                            '(¡Límite alcanzado!)'}
                    </Text>
                </TouchableOpacity>

                {error ? <Text style={GlobalStyles.errorText}>{error}</Text> : null}

                <TouchableOpacity
                    onPress={handleStart}
                    style={GlobalStyles.button}
                >
                    <Text style={GlobalStyles.buttonText}>¡Comenzar el juego!</Text>
                </TouchableOpacity>
            </View>
            </ScrollView>
        </KeyboardAvoidingView>
        </ImageBackground>
    );
};

export default Home;
