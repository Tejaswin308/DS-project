import { useState, useCallback } from 'react';
import type { Experiment, ExperimentFormData } from '../types/experiment';
import {
  loadExperiments,
  saveExperiments,
  loadCloudExperiments,
  saveCloudExperiments,
  generateId,
} from '../utils/storage';
import { cloudDefaultExperiments } from '../data/cloudComputingData';

export function useExperiments(subject: 'data-science' | 'cloud-computing' = 'data-science') {
  const isCloud = subject === 'cloud-computing';

  const [experiments, setExperiments] = useState<Experiment[]>(() =>
    isCloud ? loadCloudExperiments(cloudDefaultExperiments) : loadExperiments()
  );

  const persist = useCallback(
    (updated: Experiment[]) => {
      if (isCloud) {
        saveCloudExperiments(updated);
      } else {
        saveExperiments(updated);
      }
    },
    [isCloud]
  );

  const addExperiment = useCallback(
    (data: ExperimentFormData) => {
      const now = new Date().toISOString();
      const newExp: Experiment = {
        ...data,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      };
      setExperiments(prev => {
        const updated = [...prev, newExp].sort((a, b) => a.number - b.number);
        persist(updated);
        return updated;
      });
      return newExp;
    },
    [persist]
  );

  const updateExperiment = useCallback(
    (id: string, data: ExperimentFormData) => {
      setExperiments(prev => {
        const updated = prev
          .map(exp =>
            exp.id === id
              ? { ...exp, ...data, updatedAt: new Date().toISOString() }
              : exp
          )
          .sort((a, b) => a.number - b.number);
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const deleteExperiment = useCallback(
    (id: string) => {
      setExperiments(prev => {
        const updated = prev.filter(exp => exp.id !== id);
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const getExperiment = useCallback(
    (id: string) => experiments.find(exp => exp.id === id),
    [experiments]
  );

  const searchExperiments = useCallback(
    (query: string) => {
      if (!query.trim()) return experiments;
      const q = query.toLowerCase().trim();
      return experiments.filter(
        exp =>
          exp.title.toLowerCase().includes(q) ||
          String(exp.number).includes(q) ||
          exp.description.toLowerCase().includes(q) ||
          exp.topics.some(t => t.toLowerCase().includes(q))
      );
    },
    [experiments]
  );

  const stats = {
    total: experiments.length,
    subTotal: experiments.length * 2,
    completedPercent: experiments.length > 0 ? 100 : 0,
  };

  return {
    experiments,
    addExperiment,
    updateExperiment,
    deleteExperiment,
    getExperiment,
    searchExperiments,
    stats,
  };
}
