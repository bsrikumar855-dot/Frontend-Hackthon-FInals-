import { Crisis } from "../types";

export const mockCrises: Crisis[] = [
  {
    id: "chennai-floods-2026",
    title: "Chennai Coastal Inundation Relief",
    location: "North Chennai, Tamil Nadu",
    urgencyTier: "critical",
    summary: "Severe seasonal inundation has flooded low-lying coastal settlements, cutting off drinking water, sanitation facilities, and electricity for thousands of families.",
    peopleAffected: 45000,
    fundGoal: 1200000, // ₹12 Lakhs
    fundRaised: 840000,
    verifiedOrg: {
      name: "Tamil Nadu Voluntary Response Alliance (Reg No: NGO-48291-TN)",
      verifiedDate: "2026-06-12",
      fundAllocation: [
        { label: "Direct Food & Water Kits", percent: 50 },
        { label: "Hygiene & Medical Supplies", percent: 30 },
        { label: "Emergency Shelters & Beds", percent: 15 },
        { label: "Operations & Volunteer Transport", percent: 5 }
      ]
    },
    updates: [
      {
        date: "2026-07-10",
        title: "Community Kitchens Operational",
        body: "Established three community kitchens in Vyasarpadi and Royapuram, supplying over 3,000 hot meals daily to families stranded in waterlogged shelters.",
      },
      {
        date: "2026-07-11",
        title: "Water Purification Kits Distributed",
        body: "Distributed 1,200 gravity-based water filters and chlorine tablets to prevent the outbreak of waterborne illnesses in flood shelters.",
      }
    ]
  },
  {
    id: "assam-brahmaputra-displacement",
    title: "Brahmaputra Riverbank Displacement",
    location: "Majuli, Assam",
    urgencyTier: "critical",
    summary: "Catastrophic riverbank erosion has swept away arable land and houses, displacing over 350 rural households. Stranded families need immediate makeshift shelters and dry rations.",
    peopleAffected: 18000,
    fundGoal: 850000, // ₹8.5 Lakhs
    fundRaised: 210000,
    verifiedOrg: {
      name: "Eastern Rivers Foundation (Reg No: NGO-91043-AS)",
      verifiedDate: "2026-07-02",
      fundAllocation: [
        { label: "Bamboo Temporary Shelters", percent: 45 },
        { label: "Dry Rations & Cooking Utensils", percent: 35 },
        { label: "First Aid & Snake Anti-Venom Kits", percent: 15 },
        { label: "Local Transport Boats", percent: 5 }
      ]
    },
    updates: [
      {
        date: "2026-07-08",
        title: "Temporary Camps Raised",
        body: "Volunteers completed the erection of 45 bamboo shelters on higher ground. Initial distribution of emergency tarpaulins was successfully carried out.",
      },
      {
        date: "2026-07-10",
        title: "Medical Checkup Camp Held",
        body: "Organized a mobile health clinic in partnership with local community health officers. Treated 180 individuals for minor injuries, skin rashes, and viral fevers.",
      }
    ]
  },
  {
    id: "wayanad-landslide-aid",
    title: "Wayanad Hillside Rehabilitation",
    location: "Meppadi, Kerala",
    urgencyTier: "urgent",
    summary: "Heavy rainfall triggered localized slope failures, destroying agricultural crops and blocking critical road accesses. Relief teams are working to clear debris and support affected plantation workers.",
    peopleAffected: 12000,
    fundGoal: 1500000, // ₹15 Lakhs
    fundRaised: 1120000,
    verifiedOrg: {
      name: "Western Ghats Eco-Rescue Group (Reg No: NGO-33921-KL)",
      verifiedDate: "2026-05-20",
      fundAllocation: [
        { label: "Earth-moving Machinery & Clearing", percent: 40 },
        { label: "Compensation for Plantation Families", percent: 40 },
        { label: "Alternative Shelter Rents", percent: 15 },
        { label: "Administrative Overheads", percent: 5 }
      ]
    },
    updates: [
      {
        date: "2026-07-05",
        title: "Access Roads Partially Reopened",
        body: "Local earth-moving crews cleared major rock boulders from the main arterial road, allowing relief trucks carrying dry rations to access isolated hamlets.",
      },
      {
        date: "2026-07-09",
        title: "Livelihood Mapping Commenced",
        body: "Initiated a survey of families who lost coffee and tea farming equipment to plan direct cash transfers for tools replacement.",
      }
    ]
  },
  {
    id: "sunderbans-cyclone-salinity",
    title: "Sunderbans Saline Ingress Clean-up",
    location: "Gosaba, West Bengal",
    urgencyTier: "ongoing",
    summary: "Post-storm tidal surges flooded agricultural ponds with saline ocean water, rendering the soil unproductive and destroying local freshwater aquaculture resources.",
    peopleAffected: 28000,
    fundGoal: 600000, // ₹6 Lakhs
    fundRaised: 420000,
    verifiedOrg: {
      name: "Sunderbans Delta Restoration Trust (Reg No: NGO-11029-WB)",
      verifiedDate: "2026-04-18",
      fundAllocation: [
        { label: "Pond Desalination & Pumping", percent: 55 },
        { label: "Salt-Tolerant Paddy Seed Distribution", percent: 25 },
        { label: "Voluntary Labor Honorariums", percent: 15 },
        { label: "Water Testing Kits", percent: 5 }
      ]
    },
    updates: [
      {
        date: "2026-07-01",
        title: "12 Freshwater Ponds Desalinated",
        body: "Pumping systems have successfully evacuated salt water from 12 community ponds, replenishing them with rainwater for local aquaculture.",
      },
      {
        date: "2026-07-07",
        title: "Salt-Tolerant Seeds Arrive",
        body: "Sourced and delivered the first batch of salt-tolerant rice seeds to 110 marginal farmers in the Gosaba block.",
      }
    ]
  },
  {
    id: "thar-drought-water-security",
    title: "Thar Desert Water Security",
    location: "Barmer, Rajasthan",
    urgencyTier: "ongoing",
    summary: "Extreme summer temperatures have dried up traditional rain-fed community reservoirs (Taankas), forcing nomadic pastoralists to travel over 12km daily for potable water.",
    peopleAffected: 32000,
    fundGoal: 950000, // ₹9.5 Lakhs
    fundRaised: 580000,
    verifiedOrg: {
      name: "Desert Water Harvesting Collective (Reg No: NGO-77812-RJ)",
      verifiedDate: "2026-03-30",
      fundAllocation: [
        { label: "Taanka Desilting & Repair", percent: 60 },
        { label: "Emergency Water Tanker Supply", percent: 25 },
        { label: "Community Water Committees Training", percent: 10 },
        { label: "Operational Administration", percent: 5 }
      ]
    },
    updates: [
      {
        date: "2026-07-03",
        title: "Water Tankers Deploying Daily",
        body: "Organized daily tractor-towed water tankers delivering 10,000 liters of safe drinking water to five remote hamlets.",
      },
      {
        date: "2026-07-09",
        title: "Three Ancient Taankas Restored",
        body: "De-silted and reinforced three common harvesting structures, preparing them to collect maximum run-off in the upcoming monsoon rains.",
      }
    ]
  }
];
