import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import { css } from '../utils/rnCss';

export default function ExperienceSection({ experiences, loading, error }) {
  return (
    <View nativeID="experience" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader title="Experience" />

        {experiences.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="experience" />
        ) : (
          <View style={styles.list}>
            {experiences.map((exp) => (
              <View key={exp.id} style={[styles.card, css('pf-card')]}>
                <View style={styles.headerRow}>
                  <View style={styles.leftGroup}>
                    {exp.companyLogo ? (
                      <Image
                        source={{ uri: exp.companyLogo }}
                        style={styles.logo}
                        resizeMode="contain"
                        accessibilityLabel={exp.companyName}
                      />
                    ) : null}

                    <View style={styles.titleBlock}>
                      {exp.role ? <Text style={styles.role}>{exp.role}</Text> : null}
                      {exp.companyName ? (
                        <Text style={styles.company}>{exp.companyName}</Text>
                      ) : null}
                    </View>
                  </View>

                  {exp.period ? <Text style={styles.period}>{exp.period}</Text> : null}
                </View>

                {exp.description ? (
                  <Text style={styles.description}>{exp.description}</Text>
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
  list: {
    gap: 16,
  },
  card: {
    borderRadius: 14,
    padding: 22,
    borderLeftWidth: 3,
    borderLeftColor: '#1D4ED8',
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
    minWidth: 220,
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
    fontSize: 18,
    fontWeight: '700',
    color: '#0F295C',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  company: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#1D4ED8',
    marginTop: 2,
  },
  period: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#64748B',
  },
  description: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
    marginTop: 12,
  },
});
