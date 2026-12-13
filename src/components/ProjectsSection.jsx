import React, { useMemo, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowUpRight, FolderGit2, Layers, Star } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { css } from '../utils/rnCss';

export default function ProjectsSection({ projects }) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <View nativeID="projects" style={[styles.section, css('pf-section-ice')]}>
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Engineering Showcase"
          title="Projects"
          subtitle="Selected software, AI/ML, and cross-platform builds engineered for reliability and clarity."
        />

        {/* Category Filter Tabs */}
        <View style={styles.filterRow}>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[styles.filterPill, active && styles.filterPillActive]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{cat}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={css('pf-grid-2')}>
          {filtered.map((project) => (
            <View key={project.id} style={[styles.card, css('pf-card')]}>
              {/* Blue Header Accent */}
              <View style={styles.cardTop}>
                <View style={styles.iconBox}>
                  <Layers size={20} color="#FFFFFF" />
                </View>

                <View style={styles.badgesRight}>
                  {project.featured ? (
                    <View style={styles.featuredBadge}>
                      <Star size={12} color="#1D4ED8" />
                      <Text style={styles.featuredText}>Featured</Text>
                    </View>
                  ) : null}
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{project.category}</Text>
                  </View>
                </View>
              </View>

              <Text style={styles.title}>{project.title}</Text>
              <Text style={styles.tagline}>{project.tagline}</Text>
              <Text style={styles.desc}>{project.description}</Text>

              <View style={styles.techRow}>
                {project.tech.map((t) => (
                  <View key={t} style={styles.techChip}>
                    <Text style={styles.techText}>{t}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.footerRow}>
                {project.github ? (
                  <Pressable
                    onPress={() => Linking.openURL(project.github)}
                    style={styles.linkBtnOutline}
                  >
                    <FolderGit2 size={15} color="#1D4ED8" />
                    <Text style={styles.linkBtnOutlineText}>Source Code</Text>
                  </Pressable>
                ) : null}

                {project.demo ? (
                  <Pressable
                    onPress={() => Linking.openURL(project.demo)}
                    style={[styles.linkBtnPrimary, css('pf-btn-primary')]}
                  >
                    <Text style={styles.linkBtnPrimaryText}>Live Demo</Text>
                    <ArrowUpRight size={15} color="#FFFFFF" />
                  </Pressable>
                ) : null}
              </View>
            </View>
          ))}
        </View>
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
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
  },
  filterPill: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  filterPillActive: {
    backgroundColor: '#1D4ED8',
    borderColor: '#1D4ED8',
  },
  filterText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  card: {
    borderRadius: 22,
    padding: 26,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgesRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#DBEAFE',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  featuredText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  categoryBadge: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 6,
  },
  tagline: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#2563EB',
    marginBottom: 10,
  },
  desc: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#475569',
    marginBottom: 18,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  techChip: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 4,
    paddingHorizontal: 11,
    borderRadius: 999,
  },
  techText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#334155',
  },
  footerRow: {
    marginTop: 'auto',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  linkBtnOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  linkBtnOutlineText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  linkBtnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  linkBtnPrimaryText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
