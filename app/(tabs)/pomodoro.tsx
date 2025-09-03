import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

interface PomodoroWidgetProps {
  onStartFocus?: () => void;
}

export default function TabTwoScreen() {
    const [category, setCategory] = useState("");
  const [focusTime, setFocusTime] = useState(25);
  const [shortBreak, setShortBreak] = useState(5);
  const [longBreak, setLongBreak] = useState(15);
  const categories = [
    "DevOps",
    "Data science",
    "Leitura",
    "Escrita",
    "Alemão",
    "Espanhol"
  ];
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work');
  const [completedCycles, setCompletedCycles] = useState(0);
  const [personalize, setPersonalize] = useState(false);

  const modes = {
    work: { duration: 25, label: "Foco", icon: "Play", color: "primary" },
    shortBreak: { duration: 5, label: "Pausa Curta", icon: "Coffee", color: "primary" },
    longBreak: { duration: 15, label: "Pausa Longa", icon: "Coffee", color: "primary" }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && (minutes > 0 || seconds > 0)) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        }
      }, 1000);
    } else if (isActive && minutes === 0 && seconds === 0) {
      // Timer completed
      setIsActive(false);
      if (mode === 'work') {
        setCompletedCycles(prev => prev + 1);
        // Auto switch to break
        const nextMode = completedCycles % 4 === 3 ? 'longBreak' : 'shortBreak';
        switchMode(nextMode);
      } else {
        switchMode('work');
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, minutes, seconds, mode, completedCycles]);

  const switchMode = (newMode: typeof mode) => {
    setMode(newMode);
    setMinutes(modes[newMode].duration);
    setSeconds(0);
    setIsActive(false);
  };

  const toggle = () => {
    setIsActive(!isActive);
    if (!isActive && onStartFocus && mode === 'work') {
      onStartFocus();
    }
  };

  const reset = () => {
    setIsActive(false);
    setMinutes(modes[mode].duration);
    setSeconds(0);
  };

  const totalSeconds = modes[mode].duration * 60;
  const currentSeconds = minutes * 60 + seconds;
  const progress = ((totalSeconds - currentSeconds) / totalSeconds) * 100;

  const formatTime = (mins: number, secs: number) => {
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentMode = modes[mode];
  const ModeIcon = currentMode.icon;

  const changeFocusTime = (newTime: number) => {
    setFocusTime(newTime);
    if (mode === 'work') {
      setMinutes(newTime);
    }
  };

  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, paddingHorizontal: 20, justifyContent: 'center' }}>
        <View style={{ flex: 1, justifyContent: 'space-between' }}>
          <View style={{ marginTop: 8 }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 8, color: '#fff' }}>Pomodoro</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 16 }}>
              <Text style={{ fontSize: 14, marginRight: 8, color: '#fff' }}>Categoria:</Text>
              <View style={{ flex: 1, borderBottomWidth: 1, borderBottomColor: '#b8b8b8' }}>
                <Picker
                  selectedValue={category}
                  style={{ color: '#fff' }}
                  onValueChange={itemValue => setCategory(itemValue)}
                >
                  <Picker.Item label="Selecione..." value="" />
                  {categories.map(cat => (
                    <Picker.Item key={cat} label={cat} value={cat} />
                  ))}
                </Picker>
              </View>
            </View>
            <View style={{ alignItems: 'center', marginTop: 24 }}>
              {personalize ? (
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                  <View style={{ flex: 1, alignItems: 'center' }}>
                    <Text style={{ fontSize: 14 }}>Tempo de foco</Text>
                    <TextInput
                      style={{ borderWidth: 1, borderRadius: 8, padding: 8, width: 80, marginTop: 4 }}
                      keyboardType="numeric"
                      value={String(focusTime)}
                      onChangeText={text => changeFocusTime(Number(text))}
                    />
                  </View>
                  <View style={{ flex: 1, alignItems: 'center' }}>
                    <Text style={{ fontSize: 14 }}>Pausa curta</Text>
                    <TextInput
                      style={{ borderWidth: 1, borderRadius: 8, padding: 8, width: 80, marginTop: 4 }}
                      keyboardType="numeric"
                      value={String(shortBreak)}
                      onChangeText={text => setShortBreak(Number(text))}
                    />
                  </View>
                  <View style={{ flex: 1, alignItems: 'center' }}>
                    <Text style={{ fontSize: 14 }}>Pausa longa</Text>
                    <TextInput
                      style={{ borderWidth: 1, borderRadius: 8, padding: 8, width: 80, marginTop: 4 }}
                      keyboardType="numeric"
                      value={String(longBreak)}
                      onChangeText={text => setLongBreak(Number(text))}
                    />
                  </View>
                  <TouchableOpacity onPress={() => setPersonalize(false)} style={{ marginLeft: 8, alignSelf: 'center' }}>
                    <Text style={{ color: '#007AFF', fontWeight: 'bold' }}>Salvar</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity onPress={() => setPersonalize(true)}>
                  <Text style={{ color: '#007AFF' }}>Quer personalizar o tempo?</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
          {/* Timer Circle */}
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={200} height={200} style={{ transform: [{ rotate: '-90deg' }] }}>
              <Circle
                cx={100}
                cy={100}
                r={90}
                stroke={currentMode.color}
                strokeWidth={8}
                fill="none"
                strokeDasharray={2 * Math.PI * 90}
                strokeDashoffset={2 * Math.PI * 90 * (1 - progress / 100)}
                strokeLinecap="round"
              />
            </Svg>
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 75, fontWeight: 'semibold', fontFamily: 'monospace', color: '#cfcfcf' }}>{formatTime(minutes, seconds)}</Text>
              <Text style={{ fontSize: 16, color: '#888', marginTop: 4 }}>{currentMode.label}</Text>
            </View>
          </View>
          <View style={{ marginBottom: 16 }}>
            {/* Mode Switcher */}
            <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 16 }}>
              {Object.entries(modes).map(([key, config]) => (
                <TouchableOpacity
                  key={key}
                  onPress={() => switchMode(key as typeof mode)}
                  style={{
                    backgroundColor: mode === key ? '#016661' : '#eee',
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 16,
                    marginHorizontal: 4,
                  }}
                >
                  <Text style={{ color: mode === key ? '#fff' : '#222', fontSize: 12 }}>{config.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {/* Controls */}
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 8 }}>
              <TouchableOpacity onPress={reset} style={{ marginHorizontal: 8, padding: 8 }}>
              <MaterialIcons color="#fff" size={20} name="rotate-90-degrees-ccw" /> 
              </TouchableOpacity>
              <TouchableOpacity
                onPress={toggle}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: '#fff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 4,
                }}
              >
                {isActive ? <MaterialIcons size={24} color="#000" name="pause" /> : <MaterialIcons size={24} color="#000" name="play-arrow" />}
              </TouchableOpacity>
              <View style={{ width: 40 }} />
            </View>
            {/* Completed Cycles */}
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 8 }}>
              <Text style={{ fontSize: 14, color: '#888' }}>Ciclos:</Text>
              {Array.from({ length: 4 }).map((_, i) => (
                <View
                  key={i}
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: i < completedCycles % 4 ? '#007AFF' : '#ccc',
                    marginHorizontal: 2,
                  }}
                />
              ))}
              <Text style={{ fontSize: 14, color: '#888', marginLeft: 8 }}>{Math.floor(completedCycles / 4)} set{Math.floor(completedCycles / 4) !== 1 ? 's' : ''}</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
function onStartFocus() {
  // You could log the start, trigger analytics, or show a notification
  console.log('Focus session started in Pomodoro mode.');
}

