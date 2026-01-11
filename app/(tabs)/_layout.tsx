import {Tabs} from "expo-router";
import {ImageBackground, Image, Text, View} from "react-native";

import {icons} from "@/constants/icons";
import {images} from "@/constants/images";

const TabIcon = ({focused, icon, title}: any) => {
    if (focused) {
        return (
            <ImageBackground
                source={images.highlight}
                className="flex flex-row w-full flex-1 min-w-[112px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden"
            >

                <Image
                    source={icon}
                    tintColor="#151312"
                    className="size-5"
                />
                <Text
                    className="text-secondary text-base font-semibold ml-2">
                    {title}
                </Text>
            </ImageBackground>
        )
    }

    return (
        <View className="size-full justify-center items-center mt-4 rounded-full">
            <Image source={icon} tintColor="#A8B5DB" className="size-5"/>
        </View>
    )
}

export default function _layout() {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    width: '100%',
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center'
                },
                tabBarStyle: {
                    backgroundColor: "#0F0D23",
                    borderRadius: 50,
                    marginHorizontal: 20,
                    marginBottom: 36,
                    height: 52,
                    position: "absolute",
                    overflow: "hidden",
                    borderWidth: 1,
                    borderColor: "#0F0D23",
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.home}
                            title="Home"/>
                    ),
                    headerShown: false

                }}
            />

            <Tabs.Screen
                name="search"
                options={{
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.search}
                            title="Search"/>
                    ),
                    headerShown: false,

                }}/>
            <Tabs.Screen name="saved" options={{
                tabBarIcon: ({focused}) => (
                    <TabIcon
                        focused={focused}
                        icon={icons.save}
                        title="Saved"/>
                ),

                headerShown: false, title: "Saved"
            }}/>
            <Tabs.Screen name="profile" options={{
                tabBarIcon: ({focused}) => (
                    <TabIcon
                        focused={focused}
                        icon={icons.person}
                        title="Profile"/>
                ),
                headerShown: false, title: "Profile"
            }}/>
        </Tabs>
    );
}
