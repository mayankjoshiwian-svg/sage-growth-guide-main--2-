import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { User, Mail, Phone, Lock, Camera, CreditCard, Calendar, CheckCircle } from "lucide-react";

const Profile = () => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+91 98765 43210",
  });

  const handleSave = () => {
    toast({
      title: "Profile updated!",
      description: "Your changes have been saved successfully.",
    });
    setIsEditing(false);
  };

  const membershipData = {
    plan: "Pro",
    status: "Active",
    startDate: "January 15, 2024",
    expiryDate: "January 15, 2025",
    paymentHistory: [
      { date: "Jan 15, 2024", amount: "₹9,999", status: "Paid" },
      { date: "Dec 15, 2023", amount: "₹9,999", status: "Paid" },
      { date: "Nov 15, 2023", amount: "₹9,999", status: "Paid" },
    ],
  };

  return (
    <>
      <Helmet>
        <title>My Profile | EquiRise Advisors</title>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-24 pb-16">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-3xl font-display font-bold text-foreground mb-8">My Account</h1>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Profile Section */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Profile Photo & Info */}
                  <div className="glass-card rounded-3xl p-8">
                    <div className="flex items-start gap-6 mb-8">
                      <div className="relative">
                        <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center">
                          <User className="w-12 h-12 text-primary" />
                        </div>
                        <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>
                      <div>
                        <h2 className="text-2xl font-display font-bold text-foreground">{formData.name}</h2>
                        <p className="text-muted-foreground">{formData.email}</p>
                        <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                          <CheckCircle className="w-4 h-4" />
                          {membershipData.plan} Member
                        </div>
                      </div>
                    </div>

                    <h3 className="text-lg font-display font-bold text-foreground mb-4">Personal Details</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            disabled={!isEditing}
                            className="pl-12 h-12 rounded-xl"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            disabled={!isEditing}
                            className="pl-12 h-12 rounded-xl"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            disabled={!isEditing}
                            className="pl-12 h-12 rounded-xl"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 mt-6">
                      {isEditing ? (
                        <>
                          <Button variant="hero" onClick={handleSave}>Save Changes</Button>
                          <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                        </>
                      ) : (
                        <Button variant="outline" onClick={() => setIsEditing(true)}>Edit Profile</Button>
                      )}
                    </div>
                  </div>

                  {/* Change Password */}
                  <div className="glass-card rounded-3xl p-8">
                    <h3 className="text-lg font-display font-bold text-foreground mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Current Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input type="password" placeholder="••••••••" className="pl-12 h-12 rounded-xl" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">New Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input type="password" placeholder="••••••••" className="pl-12 h-12 rounded-xl" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Confirm New Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input type="password" placeholder="••••••••" className="pl-12 h-12 rounded-xl" />
                        </div>
                      </div>
                      <Button variant="outline">Update Password</Button>
                    </div>
                  </div>
                </div>

                {/* Sidebar - Membership */}
                <div className="space-y-6">
                  {/* Current Plan */}
                  <div className="glass-card rounded-3xl p-6">
                    <h3 className="text-lg font-display font-bold text-foreground mb-4">Current Plan</h3>
                    <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl font-display font-bold text-foreground">{membershipData.plan}</span>
                        <span className="px-2 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                          {membershipData.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">₹9,999/month</p>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Started: {membershipData.startDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Expires: {membershipData.expiryDate}</span>
                      </div>
                    </div>
                    <Button variant="hero" className="w-full mt-4">Upgrade Plan</Button>
                  </div>

                  {/* Payment History */}
                  <div className="glass-card rounded-3xl p-6">
                    <h3 className="text-lg font-display font-bold text-foreground mb-4">Payment History</h3>
                    <div className="space-y-3">
                      {membershipData.paymentHistory.map((payment, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                          <div className="flex items-center gap-3">
                            <CreditCard className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-medium text-foreground">{payment.amount}</p>
                              <p className="text-xs text-muted-foreground">{payment.date}</p>
                            </div>
                          </div>
                          <span className="text-xs text-primary font-medium">{payment.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Profile;
