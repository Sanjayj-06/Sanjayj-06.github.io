import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Calendar, Users } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import DescriptionList from './DescriptionList';
import { css } from '../utils/rnCss';

export default function LeadershipSection({ leadership, loading, error }) {
  return (
    <View nativeID="leadership" style={[styles.section, css('pf-section-ice')]}>
      <View style={styles.container}>
        <SectionHeader title="Leadership, Services & Experience" />

        {leadership.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="leadership" />
        ) : (
          <View style={css('pf-grid-2')}>
            {leadership.map((item) => (
              <View key={item.id} style={[styles.card, css('pf-card')]}>
                <View style={styles.topAccent} />

                <View style={styles.cardInner}>
                  <View style={styles.topRow}>
                    {item.logo ? (
                      <View style={styles.logoFrame}>
                        <Image
                          source={{ uri: item.logo }}
                          style={styles.logo}
                          resizeMode="contain"
                          accessibilityLabel={item.organisationName}
                        />
                      </View>
                    ) : (
                      <View style={styles.iconBadge}>
                        <Users size={19} color="#FFFFFF" />
                      </View>
                    )}

                    {item.period ? (
                      <View style={styles.periodPill}>
                        <Calendar size={12} color="#1D4ED8" />
                        <Text style={styles.periodText}>{item.period}</Text>
                      </View>
                    ) : null}
                  </View>

                  {item.role ? <Text style={styles.role}>{item.role}</Text> : null}
                  {item.organisationName ? (
                    <Text style={styles.org}>{item.organisationName}</Text>
                  ) : null}
                  {item.description ? (
                    <DescriptionList
                      description={item.description}
                      style={styles.description}
                      containerStyle={styles.descriptionList}
                    />
                  ) : null}
                </View>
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
    paddingVertical: 76,
  },
  container: {
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  card: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  topAccent: {
    height: 4,
    width: '100%',
    backgroundColor: '#2563EB',
  },
  cardInner: {
    padding: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  logoFrame: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  periodPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderRadius: 999,
  },
  periodText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  role: {
    fontSize: 19,
    lineHeight: 26,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  org: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#2563EB',
    marginTop: 4,
  },
  description: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
  },
  descriptionList: { marginTop: 12 },
});
