import { MaterialIcons } from '@expo/vector-icons';
import React from "react";
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const generateHeatmapData = () => {
  const data = [];
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;
  let quadrante: [number, number];
  if (currentMonth >= 1 && currentMonth <= 4) quadrante = [1, 4];
  else if (currentMonth >= 5 && currentMonth <= 8) quadrante = [5, 8];
  else quadrante = [9, 12];

  for (let month = quadrante[0]; month <= quadrante[1]; month++) {
    const daysInMonth = new Date(currentYear, month, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, month - 1, day);
      const level = Math.floor(Math.random() * 5);
      const mm = String(month).padStart(2, '0');
      const dd = String(day).padStart(2, '0');
      data.push({
        date: `${mm}/${dd}/${currentYear}`,
        month,
        year: currentYear,
        level,
        tasks: level * 2 + Math.floor(Math.random() * 3),
      });
    }
  }
  return data;
};

type HeatmapDay = {
  date: string;
  month: number;
  year: number;
  level: number;
  tasks: number;
};

function splitQuadrants(data: HeatmapDay[]): Record<string, HeatmapDay[]> {
  const quadrants: Record<string, HeatmapDay[]> = {
    'Jan-Abr': [],
    'Mai-Ago': [],
    'Set-Dez': [],
  };
  data.forEach((day) => {
    if (day.month >= 1 && day.month <= 4) quadrants['Jan-Abr'].push(day);
    else if (day.month >= 5 && day.month <= 8) quadrants['Mai-Ago'].push(day);
    else quadrants['Set-Dez'].push(day);
  });
  return quadrants;
}

export const ActivityHeatmap = () => {
  const heatmapData = generateHeatmapData();
  const totalTasks = heatmapData.reduce((sum, day) => sum + day.tasks, 0);
  const totalPomodoros = heatmapData.reduce((sum, day) => sum + day.level, 0);
  const streak = calculateStreak(heatmapData);
  const quadrants = splitQuadrants(heatmapData);

  // Heatmap cell colors
  const levelColors = [
    '#e0e0e0', // 0
    '#b3e5fc', // 1
    '#4fc3f7', // 2
    '#0288d1', // 3
    '#01579b', // 4
  ];
  const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Tracker de Atividade</Text>
        <MaterialIcons name="calendar-today" size={20} color="#1e90ff" style={{ marginLeft: 8 }} />
      </View>
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{totalTasks}</Text>
          <Text style={styles.statLabel}>Tarefas</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{totalPomodoros}</Text>
          <Text style={styles.statLabel}>Pomodoros</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: '#1e90ff' }]}>{streak}</Text>
          <Text style={styles.statLabel}>Dias seguidos</Text>
        </View>
      </View>
      <ScrollView style={{ maxHeight: 320 }}>
        {Object.entries(quadrants).map(([label, days]) => {
          if (days.length === 0) return null;
          // Split days into columns of 7 (each column is a week)
          const columns: HeatmapDay[][] = [];
          let weekStart = 0;
          // Find the first day of week for the first day
          const firstDayOfWeek = new Date(days[0].date).getDay();
          // Pad the first week with empty days if needed
          if (firstDayOfWeek > 0) {
            columns.push(Array(firstDayOfWeek).fill(undefined).concat(days.slice(0, 7 - firstDayOfWeek)));
            weekStart = 7 - firstDayOfWeek;
          }
          // Fill the rest of the weeks
          for (let i = weekStart; i < days.length; i += 7) {
            columns.push(days.slice(i, i + 7));
          }
          return (
            <View key={label} style={{ marginBottom: 16 }}>
              <Text style={styles.quadrantLabel}>{label}</Text>
              <View style={{ flexDirection: 'row', gap: 2 }}>
                {/* Weekday labels on the left */}
                <View style={{ flexDirection: 'column', marginRight: 2 }}>
                  {weekDays.map((wd, i) => (
                    <Text key={wd + i} style={styles.weekDay}>{wd}</Text>
                  ))}
                </View>
                {/* Heatmap columns (weeks) */}
                {columns.map((week, colIdx) => (
                  <View key={colIdx} style={{ flexDirection: 'column', gap: 2 }}>
                    {Array.from({ length: 7 }).map((_, rowIdx) => {
                      const day = week[rowIdx];
                      return day ? (
                        <View
                          key={day.date}
                          style={[styles.heatmapCell, { backgroundColor: levelColors[day.level] }]}
                        />
                      ) : (
                        <View key={`empty-${label}-${colIdx}-${rowIdx}`} style={[styles.heatmapCell, { opacity: 0 }]} />
                      );
                    })}
                  </View>
                ))}
              </View>
            </View>
          );
        })}
        {/* Legend */}
        <View style={styles.legendRow}>
          <Text style={styles.legendLabel}>Menos</Text>
          <View style={styles.legendCells}>
            {levelColors.map((color, i) => (
              <View key={i} style={[styles.heatmapCell, { backgroundColor: color }]} />
            ))}
          </View>
          <Text style={styles.legendLabel}>Mais</Text>
        </View>
      </ScrollView>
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
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: '#bbb',
  },
  quadrantLabel: {
    fontSize: 12,
    color: '#bbb',
    marginBottom: 4,
    fontWeight: 'bold',
  },
  heatmapGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
    marginBottom: 4,
  },
  weekDay: {
    width: 18,
    textAlign: 'center',
    fontSize: 10,
    color: '#888',
    marginBottom: 2,
  },
  heatmapCell: {
    width: 18,
    height: 18,
    borderRadius: 4,
    margin: 1,
    backgroundColor: '#e0e0e0',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 4,
  },
  legendLabel: {
    fontSize: 10,
    color: '#bbb',
  },
  legendCells: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
});

function calculateStreak(data: { level: number }[]): number {
  let streak = 0;
  
  for (let i = data.length - 1; i >= 0; i--) {
    if (data[i].level > 0) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}