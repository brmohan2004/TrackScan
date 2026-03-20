import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import { Color, FontFamily, FontSize, Border } from '../GlobalStyles';

// Custom Scan Icon Component
const ScanIcon = () => (
  <View style={styles.scanIconContainer}>
    <View style={styles.scanFrame}>
      <View style={styles.scanCorner} />
      <View style={[styles.scanCorner, styles.scanCornerTopRight]} />
      <View style={[styles.scanCorner, styles.scanCornerBottomLeft]} />
      <View style={[styles.scanCorner, styles.scanCornerBottomRight]} />
    </View>
  </View>
);

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface MinimizedScannerProps {
  progress: number;
  onMaximize: () => void;
}

export default function MinimizedScanner({ progress, onMaximize }: MinimizedScannerProps) {
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
    { useNativeDriver: true }
  );

  const onHandlerStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      // Snap to edges or keep within bounds
      const { translationX, translationY } = event.nativeEvent;
      
      let finalX = translationX;
      let finalY = translationY;
      
      // Keep within screen bounds
      if (finalX < -screenWidth * 0.4) finalX = -screenWidth * 0.4;
      if (finalX > screenWidth * 0.4) finalX = screenWidth * 0.4;
      if (finalY < -screenHeight * 0.3) finalY = -screenHeight * 0.3;
      if (finalY > screenHeight * 0.3) finalY = screenHeight * 0.3;
      
      Animated.parallel([
        Animated.spring(translateX, {
          toValue: finalX,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: finalY,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  return (
    <PanGestureHandler
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={onHandlerStateChange}
    >
      <Animated.View
        style={[
          styles.container,
          {
            transform: [
              { translateX },
              { translateY },
            ],
          },
        ]}
      >
        <TouchableOpacity onPress={onMaximize} style={styles.content}>
          <View style={styles.header}>
            <ScanIcon />
            <Text style={styles.text}>Scanning...</Text>
            <Text style={styles.progress}>{Math.round(progress)}%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </PanGestureHandler>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 100,
    right: 20,
    backgroundColor: Color.colorWhite,
    borderRadius: Border.br_10,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 1000,
    minWidth: 120,
  },
  content: {
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  text: {
    color: Color.colorBlack,
    fontSize: FontSize.fs_10,
    fontFamily: FontFamily.interMedium,
    marginLeft: 6,
    marginRight: 6,
  },
  progress: {
    color: Color.colorDarkslategray200,
    fontSize: FontSize.fs_10,
    fontFamily: FontFamily.interMedium,
  },
  progressBar: {
    width: 80,
    height: 4,
    backgroundColor: Color.colorGainsboro,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Color.colorDarkslategray200,
    borderRadius: 2,
  },
  scanIconContainer: {
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanFrame: {
    width: 12,
    height: 12,
    position: 'relative',
  },
  scanCorner: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: Color.colorDarkslategray200,
    top: 0,
    left: 0,
  },
  scanCornerTopRight: {
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderLeftWidth: 0,
    top: 0,
    right: 0,
    left: 'auto',
  },
  scanCornerBottomLeft: {
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderTopWidth: 0,
    bottom: 0,
    top: 'auto',
    left: 0,
  },
  scanCornerBottomRight: {
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    bottom: 0,
    right: 0,
    top: 'auto',
    left: 'auto',
  },
});