import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';

export default function Question({ route, navigation }) {
  const { data, index, answers } = route.params;

  const question = data[index];

  const [selected, setSelected] = useState(
    question.type === 'multiple-answer' ? [] : null
  );

  const toggle = (i) => {
    if (question.type === 'multiple-answer') {
      if (selected.includes(i)) {
        setSelected(selected.filter(x => x !== i));
      } else {
        setSelected([...selected, i]);
      }
    } else {
      setSelected(i);
    }
  };

  const next = () => {
    const updated = [...answers];
    updated[index] = selected;

    if (index + 1 < data.length) {
      navigation.replace('Question', {
        data,
        index: index + 1,
        answers: updated
      });
    } else {
      navigation.replace('Summary', {
        data,
        answers: updated
      });
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        {question.prompt}
      </Text>

      {question.choices.map((c, i) => (
        <Pressable
          key={i}
          onPress={() => toggle(i)}
          style={{
            padding: 10,
            marginVertical: 5,
            backgroundColor:
              question.type === 'multiple-answer'
                ? selected.includes(i) ? 'lightblue' : 'lightgray'
                : selected === i ? 'lightblue' : 'lightgray'
          }}
        >
          <Text>{c}</Text>
        </Pressable>
      ))}

      <Pressable
        testID="next-question"
        onPress={next}
        style={{
          marginTop: 20,
          padding: 12,
          backgroundColor: 'black'
        }}
      >
        <Text style={{ color: 'white' }}>Next</Text>
      </Pressable>
    </View>
  );
}