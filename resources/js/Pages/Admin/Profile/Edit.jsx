import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm, usePage } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Separator } from "@/Components/ui/separator";
import InputError from "@/Components/InputError";
import { User, Lock, Save, ShieldCheck } from "lucide-react";

export default function Edit() {
    const { auth } = usePage().props;

    const profileForm = useForm({
        name: auth.user.name,
        email: auth.user.email,
    });

    const passwordForm = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const updateProfile = (e) => {
        e.preventDefault();
        profileForm.patch(route("admin.profile.update"), {
            preserveScroll: true,
        });
    };

    const updatePassword = (e) => {
        e.preventDefault();
        passwordForm.patch(route("admin.profile.password.update"), {
            preserveScroll: true,
            onSuccess: () => passwordForm.reset(),
        });
    };

    return (
        <AdminLayout title="Profile Settings">
            <Head title="Admin Profile" />

            <div className="max-w-4xl mx-auto space-y-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Profile Settings</h1>
                    <p className="text-slate-500 text-sm">Update your account information and security settings.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" />
                            Personal Information
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Update your name and email address.
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                            <form onSubmit={updateProfile} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        value={profileForm.data.name}
                                        onChange={(e) => profileForm.setData("name", e.target.value)}
                                        className="rounded-xl"
                                        placeholder="Your full name"
                                    />
                                    <InputError message={profileForm.errors.name} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={profileForm.data.email}
                                        onChange={(e) => profileForm.setData("email", e.target.value)}
                                        className="rounded-xl"
                                        placeholder="your.email@example.com"
                                    />
                                    <InputError message={profileForm.errors.email} />
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    {profileForm.recentlySuccessful && (
                                        <p className="text-sm text-emerald-600 font-medium">Saved successfully.</p>
                                    )}
                                    <div className="flex-1" />
                                    <Button
                                        type="submit"
                                        disabled={profileForm.processing}
                                        className="rounded-xl bg-primary hover:bg-primary/90 px-6"
                                    >
                                        <Save className="mr-2 h-4 w-4" />
                                        {profileForm.processing ? "Saving..." : "Save Changes"}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <Separator className="my-8" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                            <Lock className="h-5 w-5 text-primary" />
                            Update Password
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Ensure your account is using a long, random password to stay secure.
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                            <form onSubmit={updatePassword} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="current_password">Current Password</Label>
                                    <Input
                                        id="current_password"
                                        type="password"
                                        value={passwordForm.data.current_password}
                                        onChange={(e) => passwordForm.setData("current_password", e.target.value)}
                                        className="rounded-xl"
                                        placeholder="••••••••"
                                    />
                                    <InputError message={passwordForm.errors.current_password} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password">New Password</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={passwordForm.data.password}
                                        onChange={(e) => passwordForm.setData("password", e.target.value)}
                                        className="rounded-xl"
                                        placeholder="••••••••"
                                    />
                                    <InputError message={passwordForm.errors.password} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password_confirmation">Confirm Password</Label>
                                    <Input
                                        id="password_confirmation"
                                        type="password"
                                        value={passwordForm.data.password_confirmation}
                                        onChange={(e) => passwordForm.setData("password_confirmation", e.target.value)}
                                        className="rounded-xl"
                                        placeholder="••••••••"
                                    />
                                    <InputError message={passwordForm.errors.password_confirmation} />
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    {passwordForm.recentlySuccessful && (
                                        <p className="text-sm text-emerald-600 font-medium">Password updated.</p>
                                    )}
                                    <div className="flex-1" />
                                    <Button
                                        type="submit"
                                        disabled={passwordForm.processing}
                                        className="rounded-xl bg-primary hover:bg-primary/90 px-6"
                                    >
                                        <Lock className="mr-2 h-4 w-4" />
                                        {passwordForm.processing ? "Updating..." : "Update Password"}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <Separator className="my-8" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5 text-emerald-500" />
                            Account Status
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Current permissions and account level.
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <div className="bg-emerald-50/50 rounded-2xl border border-emerald-100 p-6 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center">
                                <ShieldCheck className="h-6 w-6 text-emerald-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-emerald-900">Administrator</h3>
                                <p className="text-sm text-emerald-700">You have full access to the management console.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
