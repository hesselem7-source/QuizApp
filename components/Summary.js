import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function Summary({ route }) {
  const { data, answers } = route.params;

  let score = 0;

  const check = (correct, answer) => {
    if (Array.isArray(correct)) {
      return (
        Array.isArray(answer) &&
        correct.length === answer.length &&
        correct.every(c => answer.includes(c))
      );
    }
    return correct === answer;
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      {data.map((q, idx) => {
        const ok = check(q.correct, answers[idx]);
        if (ok) score++;

        return (
          <View key={idx} style={{ marginBottom: 20 }}>
            <Text>{q.prompt}</Text>

            {q.choices.map((c, i) => (
              <Text key={i}>{c}</Text>
            ))}

            <Text>{ok ? "Correct" : "Incorrect"}</Text>
          </View>
        );
      })}

      <Text testID="total" style={{ fontSize: 22 }}>
        Score: {score}/{data.length}
      </Text>
    </ScrollView>
  );
}