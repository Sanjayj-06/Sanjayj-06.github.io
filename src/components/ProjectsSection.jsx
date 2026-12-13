import React from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { ExternalLink } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import { css } from '../utils/rnCss';

export default function ProjectsSection({ projects, loading, error }) {
  return (
    <View nativeID="projects" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader title="Projects" />

        {projects.length === 0 ? (
          <EmptySheetState loading={loading} error={error} tabName="Project" />
        ) : (
          <View style={css('pf-grid-2')}>
            {projects.map((project) => (
              <View key={project.id} style={[styles.card, css('pf-card')]}>
                {project.images.length > 0 ? (
                  <View style={styles.imageWrap}>
                    <Image
                      source={{ uri: project.images[0] }}
                      style={styles.image}
                      resizeMode="cover"
                      accessibilityLabel={project.name || 'Project image'}
                    />
                  </View>
                ) : null}

                <View style={styles.body}>
                  {project.name ? <Text style={styles.title}>{project.name}</Text> : null}
                  {project.description ? (
                    <Text style={styles.description}>{project.description}</Text>
                  ) : null}

                  {project.repoLink ? (
                    <View style={styles.actionsRow}>
                      <Pressable
                        onPress={() => Linking.openURL(project.repoLink)}
                        style={[styles.repoBtn, css('pf-pill')]}
                      >
                        <Text style={styles.repoBtnText}>Repository</Text>
                        <ExternalLink size={14} color="#1D4ED8" />
                      </Pressable>
                    </View>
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
    overflow: 'hidden',
  },
  imageWrap: {
    width: '100%',
    height: 200,
    backgroundColor: '#F8FBFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  body: {
    padding: 22,
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F295C',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 8,
  },
  description: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#334155',
    marginBottom: 16,
  },
  actionsRow: {
    marginTop: 'auto',
    flexDirection: 'row',
  },
  repoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  repoBtnText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1D4ED8',
  },
});
