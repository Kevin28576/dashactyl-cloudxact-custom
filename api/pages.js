const indexjs = require("../index.js");
const arciotext = (require("./arcio.js")).text;
const ejs = require("ejs");
const express = require("express");
const settings = require("../settings.json");
const fetch = require('node-fetch');

module.exports.load = async function(app, db) {
  app.all("/", async (req, res) => {
    if (req.session.pterodactyl) if (req.session.pterodactyl.id !== await db.get("users-" + req.session.userinfo.id)) return res.redirect("/login?prompt=none")
    let theme = indexjs.get(req);
    if (theme.settings.mustbeloggedin.includes(req._parsedUrl.pathname)) if (!req.session.userinfo || !req.session.pterodactyl) return res.redirect("/login");
    if (theme.settings.mustbeadmin.includes(req._parsedUrl.pathname)) {
      ejs.renderFile(
        `./themes/${theme.name}/${theme.settings.notfound}`, 
        await eval(indexjs.renderdataeval),
        null,
      async function (err, str) {
        delete req.session.newaccount;
        if (!req.session.userinfo || !req.session.pterodactyl) {
          if (err) {
            console.log(`[WEBSITE] 路徑發生錯誤 ${req._parsedUrl.pathname}:`);
            console.log(err);
            return res.send("嘗試加載此頁面時發生錯誤。請聯繫工作人員以解決此相關問題。");
          };
          return res.send(str);
        };
  
        let cacheaccount = await fetch(
          settings.pterodactyl.domain + "/api/application/users/" + (await db.get("users-" + req.session.userinfo.id)) + "?include=servers",
          {
            method: "get",
            headers: { 'Content-Type': 'application/json', "Authorization": `Bearer ${settings.pterodactyl.key}` }
          }
        );
        if (await cacheaccount.statusText == "Not Found") {
          if (err) {
            console.log(`[WEBSITE] 路徑發生錯誤 ${req._parsedUrl.pathname}:`);
            console.log(err);
            return res.send("嘗試加載此頁面時發生錯誤。請聯繫工作人員以解決此相關問題。");
          };
          return res.send(str);
        };
        let cacheaccountinfo = JSON.parse(await cacheaccount.text());
      
        req.session.pterodactyl = cacheaccountinfo.attributes;
        if (cacheaccountinfo.attributes.root_admin !== true) {
          if (err) {
            console.log(`[WEBSITE] 路徑發生錯誤 ${req._parsedUrl.pathname}:`);
            console.log(err);
            return res.send("嘗試加載此頁面時發生錯誤。請聯繫工作人員以解決此相關問題。");
          };
          return res.send(str);
        };
  
        ejs.renderFile(
          `./themes/${theme.name}/${theme.settings.index}`, 
          await eval(indexjs.renderdataeval),
          null,
        function (err, str) {
          if (err) {
            console.log(`[WEBSITE] 路徑發生錯誤 ${req._parsedUrl.pathname}:`);
            console.log(err);
            return res.send("嘗試加載此頁面時發生錯誤。請聯繫工作人員以解決此相關問題。");
          };
          delete req.session.newaccount;
          res.send(str);
        });
      });
      return;
    };
    ejs.renderFile(
      `./themes/${theme.name}/${theme.settings.index}`, 
      await eval(indexjs.renderdataeval),
      null,
    function (err, str) {
      if (err) {
        console.log(`[WEBSITE] 路徑發生錯誤 ${req._parsedUrl.pathname}:`);
        console.log(err);
        return res.send("嘗試加載此頁面時發生錯誤。請聯繫工作人員以解決此相關問題。");
      };
      delete req.session.newaccount;
      res.send(str);
    });
  });

  app.use('/assets', express.static('./assets'));
};