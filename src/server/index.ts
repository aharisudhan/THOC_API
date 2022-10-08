import { ErrorCallback, retry } from "async";
import { Server } from "http";
import * as Koa from "koa";
import * as helmet from "koa-helmet";
import { ServiceContainer } from "../container";
import { AppError } from "../errors";
import * as health from "./health";
import * as middlewares from "./middlewares";
import * as user from "./users";
import * as superKingdom from "./superKingdom";
import * as kingdom from "./kingdom";
import * as phylum from "./phylum";
import * as subPhylum from "./subPhylum";
import * as crabClass from "./crabClass";
import * as order from "./order";
import * as infraOrder from "./infraOrder";
import * as section from "./section";
import * as subSection from "./subSection";
import * as superFamily from "./superFamily";
import * as family from "./family";
import * as subFamily from "./subFamily";
import * as genus from "./genus";
import * as speices from "./speices";
import * as crabDetails from "./crabDetails";
import * as crabOfTheDay from "./crabOfTheDay";
import * as koaBody from "koa-body";
import * as cors from "@koa/cors";

export class AppServer {
  private app: Koa;
  private server: Server;

  constructor(app: Koa) {
    this.app = app;
  }

  public listen(port: number): Server {
    this.server = this.app.listen(port);
    return this.server;
  }

  public getServer(): Server {
    return this.server;
  }

  public closeServer(): Promise<void> {
    if (this.server === undefined) {
      throw new AppError(10001, "Server is not initialized.");
    }

    const checkPendingRequests = (callback: ErrorCallback<Error | undefined>) => {
      this.server.getConnections((err: Error | null, pendingRequests: number) => {
        if (err) {
          callback(err);
        } else if (pendingRequests > 0) {
          callback(Error(`Number of pending requests: ${pendingRequests}`));
        } else {
          callback(undefined);
        }
      });
    };

    return new Promise<void>((resolve, reject) => {
      retry(
        { times: 10, interval: 1000 },
        checkPendingRequests.bind(this),
        ((error: Error | undefined) => {
          if (error) {
            this.server.close(() => reject(error));
          } else {
            this.server.close(() => resolve());
          }
        }).bind(this)
      );
    });
  }
}

export function createServer(container: ServiceContainer): AppServer {
  const app = new Koa();
  const appSrv = new AppServer(app);

  // Register Middlewares
  app.use(helmet());
  app.use(cors()); 
  app.use(middlewares.responseTime);
  app.use(middlewares.logRequest(container.logger));
  app.use(middlewares.errorHandler(container.logger));
  app.use(
    koaBody({
      multipart: true,
      formidable: {
        keepExtensions: true,
      },
    })
  );

  // Register routes
  health.init(app, container);
  user.init(app, container);
  superKingdom.init(app, container);
  kingdom.init(app, container);
  phylum.init(app, container);
  subPhylum.init(app, container);
  crabClass.init(app, container);
  order.init(app, container);
  infraOrder.init(app, container);
  section.init(app, container);
  subSection.init(app, container);
  superFamily.init(app, container);
  family.init(app, container);
  subFamily.init(app, container);
  genus.init(app, container);
  speices.init(app, container);
  crabDetails.init(app, container);
  crabOfTheDay.init(app, container);

  return appSrv;
}
