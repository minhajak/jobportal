import { Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

import {
  CatchupPage,
  ChatDetailPage,
  ChatListPage,
  ConnectionsPage,
  Dashboard,
  EditJobsPage,
  FollowerPage,
  FollowingPage,
  GroupRequestPage,
  GrowPage,
  HomePage,
  JobPostingPage,
  ManageMyNetworksPage,
  MyjobsPage,
  RecievedPage,
  SentPage,
  SignOutPage,
  YourGroupPage,
} from "../pages";
import {
  FollowLayout,
  GroupLayout,
  InvitationManagerLayout,
  MyNetworkLayout,
} from "../layout";

export const ProtectedGroup = (
  <>
    <Route element={<ProtectedRoute />}>
      <Route path="/home" element={<HomePage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/signout" element={<SignOutPage />} />
      //networks
      <Route path="/networks">
        <Route element={<MyNetworkLayout />}>
          <Route path="grow" element={<GrowPage />} />
          <Route path="catchup" element={<CatchupPage />} />
        </Route>
        <Route path="manage" element={<ManageMyNetworksPage />} />
        <Route path="connections" element={<ConnectionsPage />} />
        <Route element={<FollowLayout/>}>
          <Route path="following" element={<FollowingPage />} />
          <Route path="followers" element={<FollowerPage />} />
        </Route>

        <Route element={<GroupLayout />}>
          <Route path="groups" element={<YourGroupPage />} />
          <Route path="groups/requests" element={<GroupRequestPage />} />
        </Route>

        <Route element={<InvitationManagerLayout />}>
          <Route path="recieved" element={<RecievedPage />} />
          <Route path="sent" element={<SentPage />} />
        </Route>
      </Route>
      //jobs
      <Route path="/my-jobs" element={<MyjobsPage />} />
      <Route path="/jobs/edit/:jobId" element={<EditJobsPage />} />
      <Route path="/jobs/post" element={<JobPostingPage />} />
      //message
      <Route path="/chatlist-page" element={<ChatListPage />} />
      <Route path="/chatdetail/:id" element={<ChatDetailPage />} />
    </Route>
  </>
);
