import Array "mo:core/Array";

actor {
  // Data Types
  type Person = {
    name : Text;
    title : Text;
    bio : Text;
    location : Text;
    avatarUrl : Text;
  };

  type Skill = {
    name : Text;
    level : Text;
  };

  type Project = {
    title : Text;
    description : Text;
    techStack : [Text];
    url : Text;
  };

  type Contact = {
    platform : Text;
    url : Text;
  };

  // Static Data
  let person : Person = {
    name = "Alex Developer";
    title = "Software Engineer";
    bio = "Passionate developer with experience in web and blockchain technologies.";
    location = "Berlin, Germany";
    avatarUrl = "https://example.com/avatar.jpg";
  };

  let skills : [Skill] = [
    { name = "Motoko"; level = "Expert" },
    { name = "JavaScript"; level = "Advanced" },
    { name = "Rust"; level = "Intermediate" },
    { name = "React"; level = "Advanced" },
  ];

  let projects : [Project] = [
    {
      title = "IC Portfolio";
      description = "Personal portfolio website on the Internet Computer.";
      techStack = ["Motoko", "React", "IC"];
      url = "https://icp-portfolio.com";
    },
    {
      title = "Decentralized Blog";
      description = "A blogging platform powered by blockchain.";
      techStack = ["Rust", "JavaScript", "Blockchain"];
      url = "https://decentralizedblog.com";
    },
  ];

  let contacts : [Contact] = [
    { platform = "LinkedIn"; url = "https://linkedin.com/in/alexdeveloper" },
    { platform = "GitHub"; url = "https://github.com/alexdeveloper" },
    { platform = "Twitter"; url = "https://twitter.com/alexdeveloper" },
  ];

  // Query Methods
  public query ({ caller }) func getPerson() : async Person {
    person;
  };

  public query ({ caller }) func getSkills() : async [Skill] {
    skills;
  };

  public query ({ caller }) func getProjects() : async [Project] {
    projects;
  };

  public query ({ caller }) func getContacts() : async [Contact] {
    contacts;
  };
};
