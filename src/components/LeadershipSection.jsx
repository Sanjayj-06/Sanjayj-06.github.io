import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import { css } from '../utils/rnCss';

export default function LeadershipSection({ leadership, loading, error }) {
  return (
    <View nativeID="leadership" style={[styles.section, css('pf-section-tint')]}>
      <View style={styles.container}>
        <SectionHeader title="Leadership, Services & Experience" />

        {leadership.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="leadership" />
        ) : (
          <View style={css('pf-grid-2')}>
            {leadership.map((item) => (
              <View key={item.id} style={[styles.card, css('pf-card')]}>
                <View style={styles.topRow}>
                  <View style={styles.leftGroup}>
                    {item.logo ? (
                      <Image
                        source={{ uri: item.logo }}
                        style={styles.logo}
                        resizeMode="contain"
                        accessibilityLabel={item.organisationName}
                      />
                    ) : null}
                    <View style={styles.titleBlock}>
                      {item.role ? <Text style={styles.role}>{item.role}</Text> : null}
                      {item.organisationName ? (
                        <Text style={styles.org}>{item.organisationName}</Text>
                      ) : null}
                    </View>
                  </View>
                </View>

                {item.period ? <Text style={styles.period}>{item.period}</Text> : null}

                {item.description ? (
                  <Text style={styles.description}>{item.description}</Text>
                ) : null}
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    paddingVertical: 64,
  },
  container: {
    maxWidth: 1120,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  card: {
    borderRadius: 14,
    padding: 22,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  titleBlock: {
    flex: 1,
  },
  role: {
    fontSize: 17.5,
    fontWeight: '700',
    color: '#0F295C',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  org: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#1D4ED8',
    marginTop: 2,
  },
  period: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
    marginTop: 10,
  },
  description: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
    marginTop: 10,
  },
});
