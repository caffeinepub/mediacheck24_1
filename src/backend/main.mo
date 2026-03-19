import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Text "mo:core/Text";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Iter "mo:core/Iter";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type ArticleId = Nat;

  module Category {
    public type Category = {
      #rajniti;
      #desh;
      #videsh;
      #khel;
      #manoranjan;
      #vyapar;
      #video;
    };

    public func fromText(text : Text) : ?Category {
      switch (text) {
        case ("rajniti") { ?#rajniti };
        case ("desh") { ?#desh };
        case ("videsh") { ?#videsh };
        case ("khel") { ?#khel };
        case ("manoranjan") { ?#manoranjan };
        case ("vyapar") { ?#vyapar };
        case ("video") { ?#video };
        case (_) { null };
      };
    };

    public func toText(category : Category) : Text {
      switch (category) {
        case (#rajniti) { "rajniti" };
        case (#desh) { "desh" };
        case (#videsh) { "videsh" };
        case (#khel) { "khel" };
        case (#manoranjan) { "manoranjan" };
        case (#vyapar) { "vyapar" };
        case (#video) { "video" };
      };
    };
  };

  module Article {
    public type ArticleInput = {
      title : Text;
      category : Category.Category;
      excerpt : Text;
      imageUrl : Text;
      content : Text;
      isBreaking : Bool;
      isPublished : Bool;
    };

    public type Article = ArticleInput and {
      id : ArticleId;
      timestamp : Time.Time;
    };

    public func compareByTimestamp(a : Article, b : Article) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  type ArticleInput = Article.ArticleInput;
  type Article = Article.Article;

  var nextArticleId : ArticleId = 1;
  let articles = Map.empty<ArticleId, Article>();

  public type Category = Category.Category;

  // User Profile Management
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Article Management
  public shared ({ caller }) func createArticle(input : ArticleInput) : async ArticleId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create articles");
    };

    let article : Article = {
      id = nextArticleId;
      title = input.title;
      category = input.category;
      excerpt = input.excerpt;
      imageUrl = input.imageUrl;
      content = input.content;
      timestamp = Time.now();
      isBreaking = input.isBreaking;
      isPublished = input.isPublished;
    };

    articles.add(nextArticleId, article);
    nextArticleId += 1;
    article.id;
  };

  public shared ({ caller }) func updateArticle(id : ArticleId, input : ArticleInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update articles");
    };

    let existingArticle = switch (articles.get(id)) {
      case (?article) { article };
      case (_) { Runtime.trap("Article not found") };
    };

    let updatedArticle : Article = {
      id;
      title = input.title;
      category = input.category;
      excerpt = input.excerpt;
      imageUrl = input.imageUrl;
      content = input.content;
      timestamp = existingArticle.timestamp;
      isBreaking = input.isBreaking;
      isPublished = input.isPublished;
    };

    articles.add(id, updatedArticle);
  };

  public shared ({ caller }) func deleteArticle(id : ArticleId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete articles");
    };

    if (not articles.containsKey(id)) {
      Runtime.trap("Article not found");
    };

    articles.remove(id);
  };

  public query ({ caller }) func getArticle(id : ArticleId) : async ?Article {
    switch (articles.get(id)) {
      case (?article) {
        // Admins can see all articles, others can only see published articles
        if (article.isPublished or AccessControl.isAdmin(accessControlState, caller)) {
          ?article;
        } else {
          null;
        };
      };
      case (_) { null };
    };
  };

  public query ({ caller }) func getArticlesByCategory(category : Category) : async [Article] {
    articles.values().toArray().filter(
      func(article) {
        article.isPublished and article.category == category
      }
    );
  };

  public query ({ caller }) func getBreakingNews() : async [Article] {
    articles.values().toArray().filter(
      func(article) {
        article.isPublished and article.isBreaking
      }
    );
  };

  public query ({ caller }) func getLatestArticles(limit : Nat) : async [Article] {
    let published = articles.values().toArray().filter(
      func(article) {
        article.isPublished;
      }
    );

    let sorted = published.sort(Article.compareByTimestamp);

    if (limit >= sorted.size()) {
      sorted;
    } else {
      sorted.sliceToArray(0, limit);
    };
  };
};
