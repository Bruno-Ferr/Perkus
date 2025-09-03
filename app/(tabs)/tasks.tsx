import { ActivityHeatmap } from '@/components/ActivityHeatmap-notuse';
import { FocusWeekCard } from '@/components/FocusWeekCard-dontuse';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function TabThreeScreen() {
  return (
    <SafeAreaView>
      <FocusWeekCard />
      <ActivityHeatmap />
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
