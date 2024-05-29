import React from 'react';
import { TouchableOpacity } from 'react-native';

export default function CloseSubheader({ onPress, children }) {
	return (
	  <TouchableOpacity
		onPress={onPress}
		style={{
            width: 40,
            height: 40,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',	
        }}
	  >
		{children}
	  </TouchableOpacity>
	);
  }



