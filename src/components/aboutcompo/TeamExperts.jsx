import React from "react";
import { ChevronRight } from "lucide-react";

export const TeamExperts = () => {
  const team = [
    {
      name: "Er. Bhawesh Kafle",
      role: "CEO",
      department: "Founding",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Er. Atul Verma",
      role: "MD",
      department: "Founding",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Er. Nabin Maharjan",
      role: "CFO",
      department: "Founding",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Sangeet Poudel",
      role: "CTO",
      department: "Founding",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Bimal Adhikari",
      role: "Manager",
      department: "Management",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Sushant Paudel",
      role: "Operations Manager",
      department: "Management",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Anush Khadka",
      role: "Relationship Manager",
      department: "Management",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Bhumika Kafle",
      role: "CSR",
      department: "Management",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Anita&backgroundColor=ffb6c1",
    },
    {
      name: "Nikesh Pyakurel",
      role: "Project Manager / Dev Ops",
      department: "Management",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Laxman Adhikari",
      role: "Sr.Developer",
      department: "Development",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Rahul Khanal",
      role: "Team Lead",
      department: "Development",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Kishor Timalsina",
      role: "Security Enthusiast",
      department: "Founding",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Er. Rupesh Shah",
      role: "Team Lead",
      department: "Designing",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Aayush BK",
      role: "Graphics Designer",
      department: "Designing",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Debesh Bajracharya",
      role: "UI/UX Designer",
      department: "Designing",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Manoj Bhatta",
      role: "Flutter Developer",
      department: "Development",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Gangaram Mahato",
      role: "Flutter Developer",
      department: "Development",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Niroj Thapa",
      role: "Developer",
      department: "Development",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Bharat Rajbanshi",
      role: "Jr.Developer",
      department: "Development",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Sanjeev Ray",
      role: "Developer",
      department: "Development",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
    {
      name: "Kripesh Sharma",
      role: "Jr.Developer",
      department: "Development",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
    },
  ];

  const getRoleColor = (role) => {
    const colors = {
      CEO: "text-orange-500",
      MD: "text-orange-500",
      CFO: "text-orange-500",
      CTO: "text-orange-500",
      Manager: "text-orange-500",
      "Operations Manager": "text-orange-500",
      "Relationship Manager": "text-orange-500",
      CSR: "text-orange-500",
    };
    return colors[role] || "text-orange-500";
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Meet Our Experts
          </h1>
          <div className="w-20 h-1 bg-[#4292CF] mx-auto mb-6 -mt-3"></div>
          <p className="text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Meet our experts who are dedicated to delivering excellence in every
            project. From our CEO to our junior developers, each team member
            plays a crucial role in ensuring your satisfaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative group"
            >
              <div className="relative h-60 w-auto overflow-hidden bg-gray-200">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-5 relative">
                <h3 className="text-lg font-semibold text-blue-600 mb-1 hover:text-blue-700 cursor-pointer">
                  {member.name}
                </h3>
                <p
                  className={`font-semibold ${getRoleColor(member.role)} mb-1`}
                >
                  {member.role}
                </p>
                <p className="text-sm text-gray-600">{member.department}</p>

                <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <ChevronRight className="w-5 h-5 text-blue-500" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
