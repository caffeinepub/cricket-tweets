import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";

actor {
  type Cricketer = {
    name : Text;
    imageUrl : Text;
    country : ?Text;
    era : ?Text;
  };

  type Record = {
    title : Text;
    holder : Text;
    value : Text;
    year : ?Text;
    description : Text;
  };

  module Cricketer {
    public func compare(c1 : Cricketer, c2 : Cricketer) : Order.Order {
      c1.name.compare(c2.name);
    };
  };

  module Record {
    public func compare(r1 : Record, r2 : Record) : Order.Order {
      r1.title.compare(r2.title);
    };
  };

  func seededCricketers() : [Cricketer] {
    [
      {
        name = "Sachin Tendulkar";
        imageUrl = "https://example.com/sachin.jpg";
        country = ?"India";
        era = ?"1990s-2000s";
      },
      {
        name = "Sir Donald Bradman";
        imageUrl = "https://example.com/bradman.jpg";
        country = ?"Australia";
        era = ?"1930s-1940s";
      },
      {
        name = "Viv Richards";
        imageUrl = "https://example.com/viv.jpg";
        country = ?"West Indies";
        era = ?"1970s-1980s";
      },
      {
        name = "Wasim Akram";
        imageUrl = "https://example.com/wasim.jpg";
        country = ?"Pakistan";
        era = ?"1980s-1990s";
      },
    ];
  };

  func seededRecords() : [Record] {
    [
      {
        title = "Most Test Runs";
        holder = "Sachin Tendulkar";
        value = "15,921 runs";
        year = ?("2012");
        description = "Record for most runs scored in Test cricket.";
      },
      {
        title = "Highest Test Batting Average";
        holder = "Sir Donald Bradman";
        value = "99.94";
        year = ?("1948");
        description = "Highest career batting average in Test cricket history.";
      },
      {
        title = "Fastest ODI Century";
        holder = "AB de Villiers";
        value = "31 balls";
        year = ?("2015");
        description = "Fastest century in One Day Internationals.";
      },
    ];
  };

  let cricketers = seededCricketers();
  let records = seededRecords();

  public query ({ caller }) func getCricketers() : async [Cricketer] {
    cricketers.values().toArray().sort();
  };

  public query ({ caller }) func getRecords() : async [Record] {
    records.values().toArray().sort();
  };
};
