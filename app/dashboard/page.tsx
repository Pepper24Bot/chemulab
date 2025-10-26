"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserType, UserTypeLabels } from "@/const/userType";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const getUserTypeLabel = (userType: string | undefined): string => {
  if (!userType) return "N/A";
  return UserTypeLabels[userType as UserType] || "N/A";
};

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    birthdate: "",
    user_type: "",
  });
  const [updateError, setUpdateError] = useState("");
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [updating, setUpdating] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setUser(user);
        setFormData({
          first_name: user.user_metadata?.first_name || "",
          middle_name: user.user_metadata?.middle_name || "",
          last_name: user.user_metadata?.last_name || "",
          birthdate: user.user_metadata?.birthdate || "",
          user_type: user.user_metadata?.user_type || "",
        });
      } else {
        router.push("/signin");
      }
      setLoading(false);
    };

    getUser();
  }, [router, supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdateError("");
    setUpdateSuccess(false);
    setUpdating(true);

    try {
      const { error } = await supabase.auth.updateUser({
        data: formData,
      });

      if (error) throw error;

      // Refresh user data
      const {
        data: { user: updatedUser },
      } = await supabase.auth.getUser();

      if (updatedUser) {
        setUser(updatedUser);
      }

      setUpdateSuccess(true);
      setIsEditing(false);
    } catch (err: any) {
      setUpdateError(err.message || "Failed to update profile");
    } finally {
      setUpdating(false);
    }
  };

  const handleCancelEdit = () => {
    if (user) {
      setFormData({
        first_name: user.user_metadata?.first_name || "",
        middle_name: user.user_metadata?.middle_name || "",
        last_name: user.user_metadata?.last_name || "",
        birthdate: user.user_metadata?.birthdate || "",
        user_type: user.user_metadata?.user_type || "",
      });
    }
    setIsEditing(false);
    setUpdateError("");
    setUpdateSuccess(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div className="flex gap-2">
            <ThemeToggle />
            <Button onClick={handleSignOut} variant="outline">
              Sign Out
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome!</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Email: {user?.email}</p>
            <p className="text-muted-foreground mt-2">User ID: {user?.id}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Profile Information</CardTitle>
              {!isEditing && (
                <Button onClick={() => setIsEditing(true)} size="sm">
                  Edit Profile
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {updateSuccess && (
              <div className="mb-4 p-3 text-sm bg-primary/10 border border-primary/20 rounded-md">
                Profile updated successfully!
              </div>
            )}

            {updateError && (
              <div className="mb-4 p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md">
                {updateError}
              </div>
            )}

            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="first_name">First Name</Label>
                  <Input
                    id="first_name"
                    type="text"
                    value={formData.first_name}
                    onChange={(e) => handleChange("first_name", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="middle_name">Middle Name</Label>
                  <Input
                    id="middle_name"
                    type="text"
                    value={formData.middle_name}
                    onChange={(e) =>
                      handleChange("middle_name", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="last_name">Last Name</Label>
                  <Input
                    id="last_name"
                    type="text"
                    value={formData.last_name}
                    onChange={(e) => handleChange("last_name", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthdate">Birthdate</Label>
                  <Input
                    id="birthdate"
                    type="date"
                    value={formData.birthdate}
                    onChange={(e) => handleChange("birthdate", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="user_type">User Type</Label>
                  <Select
                    value={formData.user_type}
                    onValueChange={(value: string) =>
                      handleChange("user_type", value)
                    }
                  >
                    <SelectTrigger id="user_type" className="w-full">
                      <SelectValue placeholder="Select user type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={UserType.Teacher}>
                        {UserTypeLabels[UserType.Teacher]}
                      </SelectItem>
                      <SelectItem value={UserType.Student}>
                        {UserTypeLabels[UserType.Student]}
                      </SelectItem>
                      <SelectItem value={UserType.Admin}>
                        {UserTypeLabels[UserType.Admin]}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button type="submit" disabled={updating}>
                    {updating ? "Updating..." : "Save Changes"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                    disabled={updating}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <div className="space-y-2">
                <p>
                  <span className="font-semibold">First Name:</span>{" "}
                  {user?.user_metadata?.first_name || "N/A"}
                </p>
                <p>
                  <span className="font-semibold">Middle Name:</span>{" "}
                  {user?.user_metadata?.middle_name || "N/A"}
                </p>
                <p>
                  <span className="font-semibold">Last Name:</span>{" "}
                  {user?.user_metadata?.last_name || "N/A"}
                </p>
                <p>
                  <span className="font-semibold">Birthdate:</span>{" "}
                  {user?.user_metadata?.birthdate || "N/A"}
                </p>
                <p>
                  <span className="font-semibold">User Type:</span>{" "}
                  {getUserTypeLabel(user?.user_metadata?.user_type)}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
