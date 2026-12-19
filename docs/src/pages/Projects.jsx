import React from 'react';
import '../styles/Projects.css';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {

    // Universiteit Leiden Power Automate Data import Implementation
    const LeidenDataImportDescription = [
        "For Universiteit Leiden, I was tasked with proposing a functional design to automate two data import processes that the university had previously handled manually. I designed two Power Automate flows to significantly reduce the hours required for this workload, and the proposal was accepted.",
        "The first flow handles an inbound push from Unibuddy, an education technology platform that connects prospective students with current students and alumni through peer-to-peer chat, community tools, and ambassador-led engagement. I built the flow to establish a secure connection to the Unibuddy API, retrieve the relevant data, and import it directly into the landing entity.",
        "The second flow manages a pull from Student Speak, another education technology platform focused on connecting institutions with prospective students. Rather than relying on an inbound HTTP trigger, I designed a scheduled trigger that calls the Student Speak API on a recurring basis to retrieve any data updated within the past 24 hours, keeping the landing entity continuously up to date.",
        "To keep API credentials secure, I integrated Azure Key Vault into 1 flow rather than storing sensitive keys directly within Power Automate. Overall, this project allowed Universiteit Leiden to eliminate a significant amount of manual data entry, resulting in automations that are efficient, reliable, and easy to maintain for years to come."
    ];
    const LeidenDataImportTechStack = ["Microsoft Power Automate", "REST APIs", "HTTP Trigger", "JSON", "Data Integration", "Problem-Solving", "Automation", "Azure Key Vault"]

    // Intouch365 WhatsApp Integrated Custom Channel for CI-J
    const whatsAppCustomChannelDescription =[
        "The WhatsApp Integrated Custom Channel for Dynamics 365 Customer Insights - Journeys (CI-J) enables seamless, real-time customer communication directly inside marketing journeys.",
        "Built using a robust backend architecture of Dataverse Plugins and Azure Functions, the channel processes data asynchronously to maintain optimal platform speed. Outbound messages travel from Dataverse via REST APIs to the Meta Graph API, while inbound replies and delivery status updates are instantly funneled back through an Azure Function Webhook listener.",
        "Designed to streamline the marketer's workflow, the channel features a native template management tool inside a Model-Driven App. Users can create, modify, and delete marketing or utility message templates directly in Dynamics without needing a Meta Business Manager account.",
        "Because incoming responses are captured and logged on the customer record's timeline, organizations can craft highly personalized, responsive journeys that react instantly to individual consumer behavior.",
        "Thanks to the Integration of Copilot Channels, as an experimental feature you can configure a Copilot Agent to answer questions of a user when they respond back to a WhatsApp Integrated Message, and we are actively looking into using activity-tables to expand the possibilites of enhancing Journey workflows and actions.",
        "Overall, the WhatsApp Integrated Custom Chnannel for CI-J is a powerful tool that enables organizations to engage with their customers in a more personalized and efficient way, while also providing marketers with the tools they need to create effective marketing campaigns. The release of this channel will be presented in the coming months."
    ];
    const whatsAppCustomChannelTechStack = ["Microsoft Dynamics 365 Customer Insights - Journeys","Microsoft Power Apps", "Dataverse", "Dataverse Plugins", "Azure Functions", "REST APIs", "Meta Graph API", "Model-Driven App", "JavaScript", "C#", "XML"]

    // TU Delft Education Template Extended
    const tuDelftDescription = [
        "For the past six months, I have been hard at work developing essential features for the education template we have been building for one of our clients at Intouch365. As the Technical Developer on the project, I designed and architected the Data Validation mechanic on top of the Account and Contact tables, ensuring that changes to sensitive data go through a proper review process.",
        "To support this, I created the necessary client-side scripts to lock certain fields from being edited directly, and added a new ribbon button on both the Account and Contact forms so users can send a change request straight to a data validator. Behind the scenes, numerous Power Automate flows handle the background operations, determining which data validators should receive the notification to act on a given change request.",
        "Beyond the validation flow itself, I configured new environment variables to keep the solution flexible across environments and worked extensively with plugins and business rules to keep the model-driven app's core functionality reliable and maintainable.",
        "Overall, the TU Delft Education Template Extended showcases a well-architected data validation system built on the Power Platform, combining plugins, client-side scripting, and Power Automate to create a smooth and secure change management process for our client."
    ];
    const tuDelftTechStack = ["Power Automate", "Model-Driven Application", "Client-Side Scripting", "Plugins", "C#", "Problem-Solving", "Data Modeling", "Business Rules", "Dataverse", "Environment Variables", "Ribbon Customization", "JavaScript"]

    // Resource Management System
    const resourceManagementDescription = [
        "The Resource Management Planner is a comprehensive Model-Driven App that is used to keep track of the current resources of the company. It is built using Microsoft Power Apps, Power Automate, and Dataverse. The app allows users to easily manage and keep track of their hours within projects and assignments related to those projects.",
        "Due to the layout of th Model-Driven App, The Resource Management planner has been designed with a user-friendly interface that allows users to easily navigate and access information when needed. With the usage of the Power Components Framework, I have been able to create custom components that enhance the user experience and provide additional functionality to the app.",
        "The Resource Management Planner uses Power Automate workflows to streamline and process math operations in the background to evaluate the hours of the users and provide insights on their resource allocation. The app also uses business logic to do simple calculations and boolean checks within certain columns of specific forms.",
        "Overall, the Resource Management Planner is a powerful tool that helps users to manage their resources effectively and efficiently, providing them with the necessary insights to make informed decisions about their projects and assignments."
    ];
    const resourceManagementTechStack = ["Microsoft Power Apps", "Power Automate", "Dataverse", "Power Components Framework", "Business Logic", "JavaScript", "Typescript", "CSS", "XML"]

     // Intouch365 Support Portal
    const supportDescription = [
        "The Intouch365 Support Portal is a comprehensive Power apps Application designed to streamline and enhance customer support operations. Developed using Microsoft Power Apps, Power Pages, Power Automate, and Dataverse, this portal serves as a centralized platform for managing customer inquiries, and tickets.",
        " The portal features a user-friendly interface that allows support agents to efficiently track and resolve customer issues. Key functionalities include ticket creation, ticket management, and real-time updates on ticket status. The integration with Dataverse ensures that all customer data is securely stored and easily accessible.",
        " The Intouch365 Support Portal also uses a technical stack within Power Pages that allows me as a developer to enhance things through code using HTML, CSS, and JavaScript or TypeScript. This flexibility allows for customizations and enhancements to meet specific business needs.",
        "Overall, the Intouch365 Support Portal is a powerful tool that improves customer support efficiency and enhances the overall customer experience."
    ];
    const supportTechStack = ["Microsoft Power Apps", "Power Pages", "Power Automate", "Dataverse", "HTML", "CSS", "JavaScript", "TypeScript"]

    //Website Project Specific Elements
    const websiteDescription = [
        "My website is a fully completed project built using React Vite, a modern React environment that relies on TypeScript instead of JavaScript. It serves as my personal portfolio, designed to showcase my work in a clean and structured way. The core MVPs have been completed, and the site is now fully launched, with future updates planned only to enhance the experience rather than finish it.",
        "This project is simple in nature but meaningful in purpose. While frontend development isn’t my primary focus, building this site gave me valuable experience in UI, layout, and user‑oriented design. My long‑term direction remains centered on embedded systems, robotics, and emerging technologies. The website currently includes six completed pages: Homepage, About Me, Experience, Projects, Updates, and Contacts.",
        "With the site now established, I plan to publish personal articles on future projects, research topics, and technical explorations I want to share. Backend components may be added later, but for now the site functions as a complete and accessible portfolio. I’ll continue adding new projects over time so visitors can follow along with my latest work. Overall, this is a finalized web portfolio that introduces who I am and outlines the ideas and projects I aim to pursue moving forward."
    ];
    const websiteTechStack = ["React", "Typescript", "JavaScript", "CSS", "HTML", "JSON"]

    // Godot Proximity Voice addon
    const proximityVoiceDescription = [
        "Proximity Voice is an open-source addon for Godot 4.6 that brings proximity voice chat to multiplayer games. I originally built it for the maze game I've been developing, and later packaged it as a standalone plugin so other developers can drop it into their own projects. Version 1.0.0 is published on the official Godot Asset Library under the MIT license.",
        "Each player's microphone is captured and sent to the host, which relays the audio only to players within hearing range. On the listener's side, the voice is played back as 3D positional audio from the speaker's avatar, so voices naturally fade and move with distance. Voice traffic runs on its own unreliable-ordered RPC channel and works with any MultiplayerPeer, including ENet.",
        "The addon supports both push-to-talk and voice activity detection, per-player mute and volume controls, and a microphone and speaker device picker with a live input level meter. It ships with a ready-made voice panel UI, a two-instance demo scene, and a set of hooks (avatar resolver, hearing rules, roster and name providers) that let developers fit it to their own game's architecture.",
        "Going forward, I plan to keep maintaining the addon alongside my game, with compressed audio through a codec such as Opus being a natural next step beyond the current 16-bit PCM stream."
    ];
    const proximityVoiceTechStack = ["Godot 4.6", "GDScript", "Multiplayer Networking", "ENet", "RPC", "3D Positional Audio", "Voice Activity Detection", "Plugin Development", "Open Source"]

    // FollowBot Specific elements
    const followBotDescription = [
        "My team and I developed FollowBot, an autonomous robot designed to follow a person while avoiding obstacles. As our college capstone, we built both the hardware and software—3D‑printing custom parts in Fusion360 and FreeCAD, and prototyping early functionality with PlatformIO on an Arduino Uno Rev4 WiFi. We also created a React website with a Flask API to interact with the robot, with plans for a future mobile app.",
        "To support more advanced robotics tasks, we integrated a Raspberry Pi 5 with SSD storage for image processing and model training. Using ROS2 Jazzy, we connected all components of the robot, primarily programming in C++ with some Python. Our computer vision pipeline evolved from simple CNNs to YOLOv8 for object detection and tracking, built with OpenCV and TensorFlow.",
        "This project gave us hands‑on experience with embedded systems, robotics frameworks, machine learning, and web development. While we didn’t complete a fully functional robot, we built a strong foundation—and although development is paused, I fully intend to continue working on FollowBot in the future."
    ];
    const followBotTechStack = ["ROS2", "C++", "Python", "YOLOv8", "Raspberry Pi", "Arduino", "React", "Flask", "OpenCV", "TensorFlow", "Fusion360", "FreeCAD", "Embedded Systems"];

    // GadgetBuddy Specific elements
    const GadgetBuddyDescription = [
        "GadgetBuddy is a functional embedded device inspired by the PipBoy from the Fallout series, designed to bring practical survival tools into a real-world form factor. Over three months, you built a modular system that monitors temperature, humidity, air quality, time, and direction, all displayed across multiple navigable screens. The project emphasizes Test Driven Development, SOLID principles, and a flexible architecture that allows sensors and features to be swapped or extended with ease.",
        "Although not every planned feature made it into the MVP; such as the radio module, rotary encoder, and full battery integration, the final device demonstrates strong embedded engineering practices and a solid foundation for future expansion. You also documented the system thoroughly to help other hobbyists continue development, making GadgetBuddy both a personal achievement and an open platform for ongoing innovation."
    ];
    const GadgetBuddyTechStack = ["Arduino Uno", "ESP32", "Platform IO", "C/C++", "I2C", "Embedded Systems", "Test-Driven Development (TDD)", "SOLID architecture", "Git/GitHub", "Wokwi Simulator", "Modular architecture"]

    return (
        <div className="projects-container">
            <h1>Projects</h1>
            <p> The Following projects below showcase my skills and experience in various programming languages, frameworks, and tools. Each project highlights my ability to apply my knowledge to real-world scenarios and solve complex problems. Feel free to explore the projects to see the range of my capabilities and the quality of my work.
            </p>

            <div className="current-project-section">
                <h2 className="section-title">🚧 Project Currently Under Development</h2>

                <ProjectCard
                    title="Universiteit Leiden Power Automate Data Import Implementation"
                    tags={LeidenDataImportTechStack}
                    description={LeidenDataImportDescription}
                    imageSrc="/Leiden_Intouch.png"
                    alignment="left"
                />

                <ProjectCard
                    title="TU Delft Education Template Extended"
                    tags={tuDelftTechStack}
                    description={tuDelftDescription}
                    imageSrc="/TUDelft_Intouch.png"
                    alignment="right"
                />
            </div>

            <div className="maintained-projects-section">
                <h2 className="section-title">🔧 Maintained Projects</h2>

                <ProjectCard
                    title="Intouch365 WhatsApp Integrated Custom Channel for CI-J"
                    tags={whatsAppCustomChannelTechStack}
                    description={whatsAppCustomChannelDescription}
                    imageSrc="/intouch_meta.png"
                    alignment="left"
                />

                <ProjectCard
                    title="Intouch365 Resource Management Planner"
                    tags={resourceManagementTechStack}
                    description={resourceManagementDescription}
                    imageSrc="/ResourceManagementPlanner.png"
                    alignment="right"
                />

                <ProjectCard 
                    title="Intouch365 Support Portal"
                    tags={supportTechStack}
                    description={supportDescription}
                    imageSrc="/IntouchSupport.png"
                    alignment="left"
                    links={[{ text: "Intouch365 Support Portal Link", url: "https://intouch365-supportportaal.powerappsportals.com"}]}
                />

                <ProjectCard
                    title="My Personal Website"
                    tags={websiteTechStack}
                    description={websiteDescription}
                    imageSrc="/Website_Final_Addition.png"
                    alignment="right"
                    links={[
                        {text: "Frank Vanris Website Repo", url: "https://github.com/FrankVanris2/frankvanris2.github.io"}
                    ]}
                />

                <ProjectCard
                    title="Godot Proximity Voice"
                    tags={proximityVoiceTechStack}
                    description={proximityVoiceDescription}
                    imageSrc="/ProximityVoice.png"
                    alignment="left"
                    links={[
                        { text: "Godot Asset Library", url: "https://godotengine.org/asset-library/asset/5671" },
                        { text: "Godot Proximity Voice Repo", url: "https://github.com/FrankVanris2/godot-proximity-voice" }
                    ]}
                />
            </div>
            <div className="finalized-projects-section">
                <h2 className="section-title">✅ Finalized Projects</h2>
                
                <ProjectCard
                    title="FollowBot"
                    tags={followBotTechStack}
                    description={followBotDescription}
                    imageSrc="/FollowBotProject.jpg"
                    alignment="left"
                    links={[
                        { text: "FollowBot Legacy GitHub", url: "https://github.com/FrankVanris2/FollowBot_Legacy" },
                        { text: "ROS2 FollowBot Legacy GitHub", url: "https://github.com/FrankVanris2/ROS2_FollowBot_Legacy" }
                    ]}
                />

                <ProjectCard
                    title="GadgetBuddy"
                    tags={GadgetBuddyTechStack}
                    description={GadgetBuddyDescription}
                    imageSrc="/GadgetBuddy.jpeg"
                    alignment="right"
                    links={[
                        { text: "GadgetBuddy Repo", url: "https://github.com/FrankVanris2/GadgetBuddy"}
                    ]}
                />
            </div>
        </div>
    );
}

export default Projects;