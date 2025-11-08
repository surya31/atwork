'use strict';

var EMOTION_INTENSITY = {
  joy: 0.9,
  calm: 0.6,
  focused: 0.7,
  curious: 0.5,
  neutral: 0.4,
  reflective: 0.5,
  tired: 0.3,
  overwhelmed: 0.2,
  sad: 0.1,
  anxious: 0.15
};

function createId() {
  return (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)).toUpperCase();
}

module.exports = function(System) {
  var journalEntries = [];
  var chatHistory = [];

  function normalizeTags(tags) {
    if (!tags) {
      return [];
    }
    if (Array.isArray(tags)) {
      return tags.filter(Boolean).map(function(tag) { return String(tag).trim(); }).filter(Boolean);
    }
    if (typeof tags === 'string') {
      return tags.split(',').map(function(tag) { return tag.trim(); }).filter(Boolean);
    }
    return [];
  }

  function buildInsights() {
    var counts = {};
    var streak = 0;
    var lastMood;
    var moodTimeline = [];

    journalEntries.forEach(function(entry) {
      counts[entry.mood] = (counts[entry.mood] || 0) + 1;
      moodTimeline.push({
        id: entry.id,
        mood: entry.mood,
        createdAt: entry.createdAt,
        intensity: EMOTION_INTENSITY[entry.mood] || 0.4
      });
      if (entry.mood === lastMood) {
        streak += 1;
      } else {
        streak = 1;
        lastMood = entry.mood;
      }
    });

    return {
      counts: counts,
      totalEntries: journalEntries.length,
      currentStreak: streak,
      moodTimeline: moodTimeline.slice(-20)
    };
  }

  function buildGraph() {
    var nodes = [];
    var edges = [];
    var tagMap = {};

    journalEntries.forEach(function(entry) {
      nodes.push({
        id: entry.id,
        label: entry.title || entry.preview,
        type: 'entry',
        createdAt: entry.createdAt,
        mood: entry.mood
      });

      entry.tags.forEach(function(tag) {
        if (!tagMap[tag]) {
          tagMap[tag] = createId();
          nodes.push({
            id: tagMap[tag],
            label: tag,
            type: 'tag'
          });
        }

        edges.push({
          from: entry.id,
          to: tagMap[tag],
          weight: 1
        });
      });
    });

    return {
      nodes: nodes,
      edges: edges
    };
  }

  function composeContextWindow() {
    var recentEntries = journalEntries.slice(0, 5);
    var aggregated = buildInsights();

    return {
      recentEntries: recentEntries,
      insight: aggregated,
      ragSummary: recentEntries.map(function(entry) {
        return {
          id: entry.id,
          focus: entry.title,
          embeddingHint: entry.preview.slice(0, 120),
          suggestedVectors: entry.tags
        };
      }),
      knowledgePlan: {
        sources: ['gmail', 'notion', 'calendar'],
        vectorStore: 'in-memory-simulation',
        lastRebuild: new Date().toISOString()
      }
    };
  }

  function mockIntegrations() {
    return {
      gmail: {
        connected: true,
        upcomingEvents: [
          {
            id: 'gmail-1',
            title: 'Reflective walk with mentor',
            when: new Date(Date.now() + 2 * 3600000).toISOString(),
            energy: 'Restorative'
          },
          {
            id: 'gmail-2',
            title: 'Team sync: emotional check-in',
            when: new Date(Date.now() + 26 * 3600000).toISOString(),
            energy: 'Collaborative'
          }
        ]
      },
      notion: {
        connected: true,
        spaces: [
          {
            id: 'notion-1',
            name: 'Personal Growth HQ',
            lastSynced: new Date(Date.now() - 3600000).toISOString()
          },
          {
            id: 'notion-2',
            name: 'Emotional Companion Blueprint',
            lastSynced: new Date(Date.now() - 4 * 3600000).toISOString()
          }
        ]
      },
      calendar: {
        provider: 'gmail',
        connected: true,
        blocks: [
          {
            id: 'calendar-1',
            title: 'Deep work / mindful focus',
            start: new Date(Date.now() + 5 * 3600000).toISOString(),
            end: new Date(Date.now() + 7 * 3600000).toISOString(),
            moodTarget: 'focused'
          }
        ]
      }
    };
  }

  function buildPreview(text) {
    return String(text || '').trim().slice(0, 140) || 'Untitled reflection';
  }

  function formatEntry(entry) {
    return {
      id: entry.id,
      title: entry.title,
      mood: entry.mood,
      tags: entry.tags,
      createdAt: entry.createdAt,
      preview: entry.preview,
      body: entry.body,
      reflections: entry.reflections,
      media: entry.media
    };
  }

  function addChatMessage(role, text, extras) {
    var message = Object.assign({
      id: createId(),
      role: role,
      text: text,
      createdAt: new Date().toISOString()
    }, extras || {});
    chatHistory.push(message);
    return message;
  }

  function generateAssistantReply(userMessage) {
    var latestEntry = journalEntries[0];
    var tone;
    switch (userMessage.mood || (latestEntry && latestEntry.mood)) {
      case 'joy':
        tone = 'I can feel the uplift in your words—let’s capture what is working well today.';
        break;
      case 'sad':
        tone = 'Thanks for sharing something so vulnerable. I’m here with you—let’s unpack it gently.';
        break;
      case 'anxious':
        tone = 'Let’s slow the rhythm. Breathing together could help; want to jot a grounding thought?';
        break;
      case 'overwhelmed':
        tone = 'One fragment at a time. How about we prioritise a single next micro-step?';
        break;
      case 'focused':
        tone = 'Your focus is sharp—shall we outline the micro-goals that support this momentum?';
        break;
      default:
        tone = 'I’m present. Let’s explore what stands out for you right now.';
    }

    var contextualCallout = latestEntry ?
      'Earlier you journaled about "' + (latestEntry.title || latestEntry.preview) + '", maybe revisit how that insight lands today.' :
      'Whenever you’re ready, we can create your first reflection to anchor our conversations.';

    return addChatMessage('assistant', tone + ' ' + contextualCallout, {
      reference: latestEntry ? latestEntry.id : null
    });
  }

  return {
    listJournal: function(req, res) {
      res.json({
        entries: journalEntries.map(formatEntry),
        insights: buildInsights()
      });
    },

    createJournal: function(req, res) {
      var payload = req.body || {};
      var now = new Date().toISOString();
      var entry = {
        id: createId(),
        createdAt: now,
        title: payload.title && payload.title.trim() || null,
        mood: payload.mood || 'neutral',
        tags: normalizeTags(payload.tags),
        preview: buildPreview(payload.body || payload.preview || payload.title),
        body: String(payload.body || '').trim(),
        reflections: payload.reflections || [],
        media: payload.media || []
      };
      journalEntries.unshift(entry);
      res.status(201).json({
        entry: formatEntry(entry),
        insights: buildInsights()
      });
    },

    getJournal: function(req, res) {
      var entryId = req.params.entryId;
      var entry = journalEntries.find(function(item) { return item.id === entryId; });
      if (!entry) {
        return res.status(404).json({
          message: 'Journal entry not found'
        });
      }
      res.json({
        entry: formatEntry(entry)
      });
    },

    getInsights: function(req, res) {
      res.json(buildInsights());
    },

    getGraph: function(req, res) {
      res.json(buildGraph());
    },

    getIntegrations: function(req, res) {
      res.json(mockIntegrations());
    },

    getContext: function(req, res) {
      res.json(composeContextWindow());
    },

    getChatHistory: function(req, res) {
      res.json({
        history: chatHistory
      });
    },

    sendChat: function(req, res) {
      var payload = req.body || {};
      var userMessage = addChatMessage('user', payload.text || '', {
        mood: payload.mood || 'neutral'
      });
      var assistantMessage = generateAssistantReply(userMessage);
      res.status(201).json({
        history: chatHistory,
        messages: [userMessage, assistantMessage]
      });
    }
  };
};
