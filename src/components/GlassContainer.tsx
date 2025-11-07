/* ============================================
   CODE ATTRIBUTIONS
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: IIE MAST5112 Module Manual 2025*/
/*AUTHOR: The Independent Institute of Education (Pty) Ltd*/
/*DATE: 07/03/2025*/
/*VERSION: 1.0*/
/*AVAILABLE: https://advtechonline.sharepoint.com/:w:/r/sites/TertiaryStudents/_layouts/15/Doc.aspx?sourcedoc=%7BC4AAF478-96AC-4469-8005-F7CDC4A15EBB%7D&file=MAST5112MM.docx&action=default&mobileredirect=true*/

import React from 'react';

/* ============================================
   React Native Core and Expo Imports
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native Core Components and APIs*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/components-and-apis */
import { ViewStyle, StyleSheet, Dimensions, View } from 'react-native';

/*CODE ATTRIBUTION*/
/*TITLE: Expo Linear Gradient Documentation*/
/*AUTHOR: Expo Contributors*/
/*DATE: 07/11/2025*/
/*VERSION: 13.x*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/sdk/linear-gradient/ */
import { LinearGradient } from 'expo-linear-gradient';

/* ============================================
   TypeScript Props Interface
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript React Props Interface*/
/*AUTHOR: Microsoft Documentation*/
/*DATE: 07/11/2025*/
/*VERSION: Not specified*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/react-&-webpack.html */
interface GlassContainerProps {
    children: React.ReactNode;
    style?: ViewStyle;
    gradient?: [string, string, ...string[]];
}

/* ============================================
   Dimensions API
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: Dimensions API – React Native Docs*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/dimensions */
const { width } = Dimensions.get('window');

/* ============================================
   Component Definition
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Functional Component Syntax*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 18.x*/
/*AVAILABLE: https://react.dev/reference/react/Component */
const GlassContainer: React.FC<GlassContainerProps> = ({
    children,
    style,
    gradient = ['#6a11cb', '#2575fc'],
}) => {
    /*CODE ATTRIBUTION*/
    /*TITLE: Expo Linear Gradient Usage Example*/
    /*AUTHOR: Expo Documentation*/
    /*DATE: 07/11/2025*/
    /*VERSION: 13.x*/
    /*AVAILABLE: https://docs.expo.dev/versions/latest/sdk/linear-gradient/ */
    return (
        <LinearGradient
            colors={gradient}
            style={styles.container}
        >
            {/* ============================================
                Inner Glass Effect Container
                ============================================ */}

            /*CODE ATTRIBUTION*/
            /*TITLE: React Native View Styling*/
            /*AUTHOR: Meta Platforms, Inc.*/
            /*DATE: 07/11/2025*/
            /*VERSION: 0.76*/
            /*AVAILABLE: https://reactnative.dev/docs/view */
            <View style={[styles.glassContainer, style]}>
                {children}
            </View>
        </LinearGradient>
    );
};

/* ============================================
   Stylesheet Section
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native StyleSheet API*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/stylesheet */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    glassContainer: {
        width: width * 0.9,
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
});

/* ============================================
   Component Export
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: React Native Component Export Syntax*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 07/11/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/components-and-apis */
export default GlassContainer;

