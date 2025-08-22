import { useTaskContext } from "@/components/providers/task-provider";
import TaskCard from "@/components/ui/task-card";
import { ITaskProps } from "@/types/task.type";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Link } from "expo-router";
import React, { useState } from "react";
import { FlatList, RefreshControl, SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function TaskManager() {
  const { tasks } = useTaskContext();
  const [filterBy, setFilterBy] = useState<"all" | "pending" | "completed">("all");
  const [refreshing, setRefreshing] = useState(false);

  const filteredTasks = tasks.filter((task) => {
    switch (filterBy) {
      case "pending":
        return !task.completed;
      case "completed":
        return task.completed;
      default:
        return true;
    }
  });

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const renderTaskItem = ({ item }: { item: ITaskProps }) => <TaskCard task={item} key={item.id} />;

  const renderEmptyState = () => (
    <View className="flex-1 items-center justify-center py-20">
      <Text className="text-6xl mb-4">📝</Text>
      <Text className="text-xl font-bold text-foreground mb-2">{filterBy === "all" ? "No tasks yet" : `No ${filterBy} tasks`}</Text>
      <Text className="text-grey text-center px-8 mb-6">
        {filterBy === "all" ? "Get started by adding your first task!" : `You don't have any ${filterBy} tasks at the moment.`}
      </Text>
      {filterBy === "all" && (
        <Link href="/(root)/create" className="bg-primary px-6 py-3 rounded-lg">
          <Text className="text-primary-foreground font-medium">Add Your First Task</Text>
        </Link>
      )}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="bg-grey6 px-6 py-3 border-b border-grey3">
        <View className="flex-row">
          {[
            { key: "all", label: "All Tasks" },
            { key: "pending", label: "Pending" },
            { key: "completed", label: "Completed" },
          ].map((filter) => (
            <TouchableOpacity
              key={filter.key}
              onPress={() => setFilterBy(filter.key as any)}
              className={`flex-1 py-2 mr-2 rounded-lg ${filterBy === filter.key ? "bg-secondary" : "bg-grey4"}`}>
              <Text className={`text-center font-medium ${filterBy === filter.key ? "text-background" : "text-grey"}`}>{filter.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="flex-1 px-6">
        <FlatList
          data={filteredTasks}
          renderItem={renderTaskItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={renderEmptyState}
          contentContainerStyle={{
            paddingTop: 16,
            paddingBottom: 100,
            flexGrow: 1,
          }}
        />
      </View>

      <Link className="absolute bottom-10 right-10 bg-primary size-14 rounded-full items-center justify-center" href="/(root)/create">
        <View className="w-full h-full items-center justify-center">
          <AntDesign name="plus" size={25} color="black" className="!text-primary-foreground" />
        </View>
      </Link>
    </SafeAreaView>
  );
}
