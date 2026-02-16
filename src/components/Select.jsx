import { View, Text, Pressable, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import DropDownIcon from '../assets/icons/DropDownIcon';

const Select = ({ value, setValue, placeholder, items }) => {
  const [label, setLabel] = useState(null);
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(82);

  const handleItemClick = item => {
    setLabel(item.label);
    setValue(item.value);
    setOpen(false);
  };

  return (
    <View>
      <Pressable style={styles.top} onPress={() => setOpen(!open)}>
        <Text style={{ color: !value ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.9)' }}>
          {label || placeholder}
        </Text>
        <DropDownIcon />
      </Pressable>
      {open && (
        <View
          style={[styles.content, { bottom: -height - 8 }]}
          onLayout={e => setHeight(e.nativeEvent.layout.height)}
        >
          {items?.map((item, i) => (
            <Pressable onPress={() => handleItemClick(item)}>
              <Text
                style={[
                  styles.content_item,
                  { borderBottomWidth: i < items.length - 1 ? 1 : 0 },
                ]}
              >
                {item?.label}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  top: {
    width: '100%',
    paddingTop: 10,
    paddingBottom: 11,
    paddingLeft: 11,
    paddingRight: 15,
    borderWidth: 1,
    borderColor: '#DDDCDC',
    backgroundColor: '#F2F3F7',
    borderRadius: 10,
    height: 44,
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  content: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#DDDCDC',
    backgroundColor: '#F2F3F7',
    borderRadius: 10,
    marginTop: 8,

    position: 'absolute',
    zIndex: 999,
  },

  content_item: {
    paddingTop: 9,
    paddingLeft: 15,
    paddingBottom: 10,
    borderBottomColor: '#DEDFE4',
  },
});

export default Select;
