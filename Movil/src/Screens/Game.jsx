import React, { useState, useEffect, useRef } from 'react';
import { View, Text, FlatList, TouchableOpacity, Animated, Easing, ScrollView, Image, ImageBackground } from 'react-native';
import GlobalStyles from '../StylesGlobal/GlobalStyles';
import { gameQuestions, getPenalty } from '../data/gameQuestions';

const Game = ({ route }) => {
    const { players, gameType } = route.params;
    const [currentPlayer, setCurrentPlayer] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState('');
    const [showQuestion, setShowQuestion] = useState(false);
    const [isSpinning, setIsSpinning] = useState(false);
    const [selectedPlayer, setSelectedPlayer] = useState(null);
    const [showVerification, setShowVerification] = useState(false);
    const [showPenalty, setShowPenalty] = useState(false);
    const [currentPenalty, setCurrentPenalty] = useState('');
    const [consecutiveTruths, setConsecutiveTruths] = useState({}); // Contador de verdades consecutivas por jugador
    const [playerPoints, setPlayerPoints] = useState({}); // Sistema de puntos por jugador
    const spinAnim = useRef(new Animated.Value(0)).current;
    const [fadeAnim] = useState(new Animated.Value(0));

    const spinWheel = () => {
        if (isSpinning) return;
        
        setIsSpinning(true);
        setShowQuestion(false);
        
        // Número aleatorio de vueltas completas (entre 5 y 8 para más giros)
        const rotations = 5 + Math.random() * 3;
        // Posición final aleatoria (jugador seleccionado)
        const finalPlayer = Math.floor(Math.random() * players.length);
        // Calcular el ángulo final
        const finalPosition = rotations * 360 + (360 / players.length) * finalPlayer;

        spinAnim.setValue(0);
        
        // Animación en dos fases para un efecto más realista
        Animated.sequence([
            // Primera fase: aceleración rápida
            Animated.timing(spinAnim, {
                toValue: 0.7,
                duration: 1000,
                easing: Easing.bezier(0.25, 0.1, 0.25, 1),
                useNativeDriver: true,
            }),
            // Segunda fase: desaceleración gradual
            Animated.timing(spinAnim, {
                toValue: 1,
                duration: 2500,
                easing: Easing.bezier(0.1, 0, 0.1, 1),
                useNativeDriver: true,
            }),
        ]).start(() => {
            setIsSpinning(false);
            setCurrentPlayer(finalPlayer);
            setSelectedPlayer(finalPlayer);
        });
    };

    const getRandomQuestion = (type) => {
        const questions = gameQuestions[gameType][type];
        const randomIndex = Math.floor(Math.random() * questions.length);
        return questions[randomIndex];
    };

    const updatePlayerPoints = (player, success) => {
        setPlayerPoints(prev => ({
            ...prev,
            [player]: (prev[player] || 0) + (success ? 1 : -1)
        }));
    };

    const handleChoice = (choice) => {
        const isRestrictedMode = ['hot', 'picante', 'extremo'].includes(gameType);
        const playerTruths = consecutiveTruths[selectedPlayer] || 0;
        
        // Si está en modo restringido y ya usó 3 verdades, no hacer nada
        if (isRestrictedMode && choice.toLowerCase() === 'verdad' && playerTruths >= 3) {
            return;
        }

        const question = getRandomQuestion(choice.toLowerCase());
        setCurrentQuestion(question);
        setShowQuestion(true);
        setShowVerification(false);
        setShowPenalty(false);

        // Actualizar el contador de verdades consecutivas
        if (isRestrictedMode) {
            if (choice.toLowerCase() === 'verdad') {
                setConsecutiveTruths(prev => ({
                    ...prev,
                    [selectedPlayer]: (prev[selectedPlayer] || 0) + 1
                }));
            } else {
                // Reiniciar el contador si elige reto
                setConsecutiveTruths(prev => ({
                    ...prev,
                    [selectedPlayer]: 0
                }));
            }
        }
        
        // Animar la aparición de la pregunta
        Animated.sequence([
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 0,
                useNativeDriver: true
            }),
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true
            })
        ]).start();
    };

    const getGameTypeColor = () => {
        const colors = {
            tranquilo: '#4CAF50',
            hot: '#FF9800',
            picante: '#F44336',
            extremo: '#9C27B0'
        };
        return colors[gameType] || colors.tranquilo;
    };

    const getGameTypeEmoji = () => {
        const emojis = {
            tranquilo: '😊',
            hot: '🔥',
            picante: '🌶️',
            extremo: '🚀'
        };
        return emojis[gameType] || '🎲';
    };

    return (
        <ImageBackground 
            source={require('../../assets/Fondo.png')}
            style={GlobalStyles.backgroundImage}
            resizeMode="cover"
        >
            <ScrollView 
                style={GlobalStyles.container}
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
            <View style={[GlobalStyles.gameHeader, { backgroundColor: getGameTypeColor() + '20' }]}>
                <Text style={GlobalStyles.title}>
                    {getGameTypeEmoji()} ¡Verdad o Reto! {getGameTypeEmoji()}
                </Text>
                <Text style={[GlobalStyles.subtitle, { color: getGameTypeColor() }]}>
                    Modo {gameType.charAt(0).toUpperCase() + gameType.slice(1)}
                </Text>
            </View>

            <View style={[GlobalStyles.card, { alignItems: 'center' }]}>
                <Text style={GlobalStyles.subtitle}>
                    {isSpinning ? '¡Girando!' : selectedPlayer !== null ? 'Turno de:' : 'Gira la ruleta'}
                </Text>
                
                <View style={{
                    width: 300,
                    height: 300,
                    marginVertical: 20,
                    position: 'relative',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    {/* Círculo de jugadores */}
                    <View style={{
                        width: '100%',
                        height: '100%',
                        position: 'absolute',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        {players.map((player, index) => {
                            const angle = (360 / players.length) * index;
                            const radius = 130; // Radio del círculo
                            const x = radius * Math.cos((angle * Math.PI) / 180);
                            const y = radius * Math.sin((angle * Math.PI) / 180);
                            return (
                                <View
                                    key={index}
                                    style={{
                                        position: 'absolute',
                                        transform: [
                                            { translateX: x },
                                            { translateY: y }
                                        ],
                                        backgroundColor: currentPlayer === index ? getGameTypeColor() + '40' : 'transparent',
                                        padding: 8,
                                        borderRadius: 10,
                                    }}
                                >
                                    <Text style={{
                                        color: currentPlayer === index ? getGameTypeColor() : '#666',
                                        fontWeight: 'bold',
                                        fontSize: 16,
                                    }}>
                                        {player}
                                    </Text>
                                </View>
                            );
                        })}
                    </View>

                    {/* Botella */}
                    <Animated.View
                        style={{
                            width: 220,
                            height: 220,
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: [{
                                rotate: spinAnim.interpolate({
                                    inputRange: [0, 0.7, 1],
                                    outputRange: ['0deg', '1440deg', '1800deg'],
                                })
                            }],
                            opacity: isSpinning ? 0.9 : 1
                        }}
                    >
                        <Image
                            source={require('../../assets/botella.png')}
                            style={{
                                width: '100%',
                                height: '100%',
                                resizeMode: 'contain',
                            }}
                        />
                    </Animated.View>
                </View>

                {selectedPlayer !== null && !isSpinning && (
                    <Text style={[GlobalStyles.title, { fontSize: 24, color: getGameTypeColor() }]}>
                        {players[selectedPlayer]}
                    </Text>
                )}

                {!isSpinning && !showQuestion && (
                    <TouchableOpacity
                        style={[GlobalStyles.button, { backgroundColor: getGameTypeColor() }]}
                        onPress={spinWheel}
                    >
                        <Text style={GlobalStyles.buttonText}>
                            {selectedPlayer === null ? 'Girar Ruleta ' : 'Girar de Nuevo '}
                        </Text>
                    </TouchableOpacity>
                )}
            </View>

            {showQuestion ? (
                <Animated.View 
                    style={[
                        GlobalStyles.card,
                        {
                            opacity: fadeAnim,
                            transform: [{
                                translateY: fadeAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [50, 0]
                                })
                            }]
                        }
                    ]}
                >
                    <Text style={[GlobalStyles.subtitle, { color: getGameTypeColor() }]}>
                        Tu {currentQuestion.includes('?') ? 'Verdad' : 'Reto'}:
                    </Text>
                    <Text style={[GlobalStyles.text, { fontSize: 18, textAlign: 'center', marginTop: 10 }]}>
                        {currentQuestion}
                    </Text>

                    {!showVerification && !showPenalty && (
                        <TouchableOpacity
                            style={[GlobalStyles.button, { backgroundColor: getGameTypeColor(), marginTop: 20 }]}
                            onPress={() => setShowVerification(true)}
                        >
                            <Text style={GlobalStyles.buttonText}>¡Completado! ✅</Text>
                        </TouchableOpacity>
                    )}

                    {showVerification && !showPenalty && (
                        <View style={{ marginTop: 20 }}>
                            <Text style={[GlobalStyles.subtitle, { textAlign: 'center' }]}>
                                ¿Cumplió con el {currentQuestion.includes('?') ? 'desafío' : 'reto'}?
                            </Text>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 }}>
                                <TouchableOpacity
                                    style={[GlobalStyles.button, { backgroundColor: '#4CAF50', flex: 1, marginRight: 5 }]}
                                    onPress={() => {
                                        updatePlayerPoints(selectedPlayer, true);
                                        setShowQuestion(false);
                                        setShowVerification(false);
                                        setCurrentPlayer((prev) => (prev + 1) % players.length);
                                        spinWheel();
                                    }}
                                >
                                    <Text style={GlobalStyles.buttonText}>Sí ✅</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[GlobalStyles.button, { backgroundColor: '#f44336', flex: 1, marginLeft: 5 }]}
                                    onPress={() => {
                                        updatePlayerPoints(selectedPlayer, false);
                                        setShowVerification(false);
                                        setShowPenalty(true);
                                        setCurrentPenalty(getPenalty(gameType));
                                    }}
                                >
                                    <Text style={GlobalStyles.buttonText}>No ❌</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    {showPenalty && (
                        <View style={{ marginTop: 20 }}>
                            <Text style={[GlobalStyles.subtitle, { color: '#f44336', textAlign: 'center' }]}>
                                ¡Penitencia! 😈
                            </Text>
                            <Text style={[GlobalStyles.text, { fontSize: 18, textAlign: 'center', marginTop: 10 }]}>
                                {currentPenalty}
                            </Text>
                            <TouchableOpacity
                                style={[GlobalStyles.button, { backgroundColor: getGameTypeColor(), marginTop: 20 }]}
                                onPress={() => {
                                    setShowQuestion(false);
                                    setShowPenalty(false);
                                    setCurrentPlayer((prev) => (prev + 1) % players.length);
                                    spinWheel();
                                }}
                            >
                                <Text style={GlobalStyles.buttonText}>Continuar</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </Animated.View>
            ) : null}

            {selectedPlayer !== null && !isSpinning && !showQuestion && (
                <View style={GlobalStyles.gameControls}>
                    <TouchableOpacity
                        style={[
                            GlobalStyles.button,
                            { 
                                flex: 1, 
                                marginRight: 8, 
                                backgroundColor: ['hot', 'picante', 'extremo'].includes(gameType) && (consecutiveTruths[selectedPlayer] || 0) >= 3 
                                    ? '#ccc' 
                                    : getGameTypeColor() 
                            }
                        ]}
                        onPress={() => handleChoice('Verdad')}
                        disabled={['hot', 'picante', 'extremo'].includes(gameType) && (consecutiveTruths[selectedPlayer] || 0) >= 3}
                    >
                        <Text style={[
                            GlobalStyles.buttonText,
                            ['hot', 'picante', 'extremo'].includes(gameType) && (consecutiveTruths[selectedPlayer] || 0) >= 3 
                                ? { color: '#666' } 
                                : {}
                        ]}>
                            Verdad 🤔
                            {['hot', 'picante', 'extremo'].includes(gameType) && (consecutiveTruths[selectedPlayer] || 0) >= 3 
                                ? ' ❌' 
                                : ''}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            GlobalStyles.button,
                            { flex: 1, marginLeft: 8, backgroundColor: getGameTypeColor() }
                        ]}
                        onPress={() => handleChoice('Reto')}
                    >
                        <Text style={GlobalStyles.buttonText}>Reto 🎯</Text>
                    </TouchableOpacity>
                </View>
            )}

            <View style={GlobalStyles.card}>
                <FlatList
                    style={GlobalStyles.playerList}
                    data={players}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item, index }) => (
                        <View style={[
                            GlobalStyles.playerItem,
                            { 
                                marginHorizontal: 5,
                                backgroundColor: index === currentPlayer ? getGameTypeColor() + '40' : 'transparent'
                            }
                        ]}>
                            <View style={{ alignItems: 'center' }}>
                                <Text style={[
                                    GlobalStyles.text,
                                    { 
                                        color: index === currentPlayer ? getGameTypeColor() : GlobalStyles.text.color,
                                        fontWeight: index === currentPlayer ? 'bold' : 'normal'
                                    }
                                ]}>
                                    {item}
                                </Text>
                                <Text style={[
                                    GlobalStyles.text,
                                    { 
                                        fontSize: 12,
                                        color: (playerPoints[index] || 0) >= 0 ? '#4CAF50' : '#f44336',
                                        fontWeight: 'bold'
                                    }
                                ]}>
                                    Puntos: {playerPoints[index] || 0}
                                </Text>
                            </View>
                        </View>
                    )}
                />
            </View>
        </ScrollView>
        </ImageBackground>
    );
};

export default Game;
