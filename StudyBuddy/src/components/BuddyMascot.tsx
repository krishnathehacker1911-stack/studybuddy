import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/src/theme';

export type BuddyExpression =
  | 'happy'
  | 'studying'
  | 'thinking'
  | 'celebrating'
  | 'sleeping'
  | 'encouraging';

type BuddyMascotProps = {
  size?: number;
  expression?: BuddyExpression;
};

/**
 * A lightweight, original Buddy mascot drawn with native Views.
 * Keeping the illustration in code avoids a large image asset and works offline.
 */
export function BuddyMascot({ size = 180, expression = 'happy' }: BuddyMascotProps) {
  const unit = size / 180;
  const scale = (value: number) => value * unit;
  const sleeping = expression === 'sleeping';
  const thinking = expression === 'thinking';
  const celebrating = expression === 'celebrating';
  const studying = expression === 'studying';

  return (
    <View
      accessible
      accessibilityLabel={`Buddy, ${expression}`}
      style={{ width: size, height: scale(196), alignItems: 'center' }}>
      {celebrating ? <Text style={[styles.sparkle, { top: scale(30), left: scale(18) }]}>✦</Text> : null}
      {celebrating ? <Text style={[styles.sparkle, { top: scale(20), right: scale(18), color: '#F3A64A' }]}>✦</Text> : null}
      {thinking ? <View style={[styles.thought, { top: scale(18), right: scale(18) }]} /> : null}

      <View style={[styles.antennaStem, { top: scale(11), width: scale(5), height: scale(22) }]} />
      <View style={[styles.antennaTip, { top: scale(3), width: scale(15), height: scale(15), borderRadius: scale(8) }]} />

      <View
        style={[
          styles.ear,
          { top: scale(68), left: scale(10), width: scale(22), height: scale(40), borderRadius: scale(12) },
        ]}
      />
      <View
        style={[
          styles.ear,
          { top: scale(68), right: scale(10), width: scale(22), height: scale(40), borderRadius: scale(12) },
        ]}
      />

      <View
        style={[
          styles.head,
          {
            top: scale(31),
            width: scale(142),
            height: scale(112),
            borderRadius: scale(34),
          },
        ]}>
        <View style={[styles.facePanel, { borderRadius: scale(26) }]}>
          <View style={styles.eyeRow}>
            <View
              style={[
                styles.eye,
                { width: scale(sleeping ? 14 : 10), height: scale(sleeping ? 3 : studying ? 8 : 10) },
                thinking && { transform: [{ translateX: scale(3) }] },
              ]}
            />
            <View
              style={[
                styles.eye,
                { width: scale(sleeping ? 14 : 10), height: scale(sleeping ? 3 : studying ? 8 : 10) },
                thinking && { transform: [{ translateX: scale(7) }] },
              ]}
            />
          </View>
          <View style={[styles.cheek, { left: scale(18), top: scale(62) }]} />
          <View style={[styles.cheek, { right: scale(18), top: scale(62) }]} />
          <View
            style={[
              styles.mouth,
              {
                width: scale(celebrating ? 25 : 22),
                height: scale(celebrating ? 16 : 12),
                borderBottomWidth: scale(sleeping ? 2 : 3),
                borderRadius: scale(14),
              },
              sleeping && { width: scale(13), height: scale(3), borderBottomWidth: 0, backgroundColor: palette.purpleDeep },
            ]}
          />
        </View>
      </View>

      <View
        style={[
          styles.body,
          {
            top: scale(132),
            width: scale(92),
            height: scale(47),
            borderRadius: scale(20),
          },
        ]}>
        <View style={[styles.bodyScreen, { width: scale(37), height: scale(19), borderRadius: scale(9) }]}>
          <View style={[styles.bodyDot, { width: scale(5), height: scale(5), borderRadius: scale(3) }]} />
          <View style={[styles.bodyDot, { width: scale(5), height: scale(5), borderRadius: scale(3) }]} />
        </View>
      </View>

      <View style={[styles.arm, { top: scale(139), left: scale(31), width: scale(19), height: scale(31), borderRadius: scale(12), transform: [{ rotate: '-24deg' }] }]} />
      <View style={[styles.arm, { top: scale(139), right: scale(31), width: scale(19), height: scale(31), borderRadius: scale(12), transform: [{ rotate: '24deg' }] }]} />
      <View style={[styles.base, { top: scale(174), width: scale(116), height: scale(14), borderRadius: scale(9) }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  antennaStem: {
    position: 'absolute',
    backgroundColor: palette.purpleDeep,
    borderRadius: 4,
  },
  antennaTip: {
    position: 'absolute',
    backgroundColor: '#F4B35E',
    borderWidth: 3,
    borderColor: palette.white,
    zIndex: 2,
  },
  ear: {
    position: 'absolute',
    backgroundColor: '#A68DE3',
    borderWidth: 3,
    borderColor: palette.white,
  },
  head: {
    position: 'absolute',
    backgroundColor: palette.purple,
    borderWidth: 4,
    borderColor: palette.white,
    padding: 8,
    shadowColor: '#6B55A5',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 4,
  },
  facePanel: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FBF9FF',
  },
  eyeRow: {
    position: 'absolute',
    top: '34%',
    width: '54%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eye: {
    backgroundColor: palette.ink,
    borderRadius: 8,
  },
  cheek: {
    position: 'absolute',
    width: 10,
    height: 6,
    borderRadius: 8,
    backgroundColor: '#F5C7D1',
  },
  mouth: {
    position: 'absolute',
    top: '59%',
    borderBottomColor: palette.purpleDeep,
  },
  thought: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: '#F4B35E',
  },
  sparkle: {
    position: 'absolute',
    zIndex: 3,
    color: palette.purple,
    fontSize: 24,
    fontWeight: '700',
  },
  body: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#C9B8F4',
    borderWidth: 3,
    borderColor: palette.white,
  },
  bodyScreen: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    backgroundColor: '#F7F3FF',
  },
  bodyDot: {
    backgroundColor: palette.purpleDeep,
  },
  arm: {
    position: 'absolute',
    backgroundColor: '#A68DE3',
    borderWidth: 3,
    borderColor: palette.white,
  },
  base: {
    position: 'absolute',
    backgroundColor: palette.purpleDeep,
  },
});
