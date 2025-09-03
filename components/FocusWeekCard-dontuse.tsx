import { MaterialIcons } from '@expo/vector-icons';
import React from "react";
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const areaData = [
  { name: "Tecnologia/carreira", percentage: 50, color: "#4285F4" },
  { name: "Vida Pessoal & Saúde", percentage: 10, color: "#34A853" }, 
  { name: "Relacionamentos", percentage: 15, color: "#EA4335" },
  { name: "Desenvolvimento Pessoal", percentage: 25, color: "#FBBC05" },
];

export const FocusWeekCard = () => {
  const circumference = 2 * Math.PI * 70;
  let offset = 0;
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Foco da Semana</Text>
        <MaterialIcons name="trending-up" size={20} color="#1e90ff" style={{ marginLeft: 8 }} />
      </View>
      <View style={styles.chartContainer}>
        <Svg width={160} height={160} style={{ transform: [{ rotate: '-90deg' }] }}>
          <Circle
            cx={80}
            cy={80}
            r={70}
            fill="none"
            stroke="#ccc"
            strokeWidth={8}
          />
          {areaData.map((area, index) => {
            const strokeDasharray = (area.percentage / 100) * circumference;
            const strokeDashoffset = -offset;
            offset += strokeDasharray;
            return (
              <Circle
                key={area.name}
                cx={80}
                cy={80}
                r={70}
                fill="none"
                stroke={area.color}
                strokeWidth={10}
                strokeLinecap="butt"
                strokeDasharray={`${strokeDasharray},${circumference}`}
                strokeDashoffset={strokeDashoffset}
                opacity={1}
              />
            );
          })}
        </Svg>
        <View style={styles.centerContent}>
          <Text style={styles.hours}>{Math.round(Math.random() * 100)} h</Text>
          <Text style={styles.label}>Em foco</Text>
        </View>
      </View>
      <View style={styles.legendContainer}>
        {areaData.map((area) => (
          <View key={area.name} style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: area.color }]} />
            <Text style={styles.legendText}>{area.name}</Text>
            <Text style={styles.legendPercent}>{area.percentage}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#222',
    borderRadius: 16,
    padding: 16,
    margin: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  centerContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hours: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  label: {
    fontSize: 14,
    color: '#bbb',
    marginTop: 4,
  },
  legendContainer: {
    marginTop: 8,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    flex: 1,
    fontSize: 14,
    color: '#bbb',
  },
  legendPercent: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 8,
  },
});